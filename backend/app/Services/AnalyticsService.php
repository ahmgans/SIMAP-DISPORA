<?php

namespace App\Services;

use App\Models\Kecamatan;
use App\Models\KegiatanPemuda;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class AnalyticsService
{
    /**
     * 1. Menghitung Total Kegiatan Bulan Ini vs Bulan Lalu beserta Persentase Pertumbuhan
     */
    public function getTotalKegiatanComparison(): array
    {
        $now = Carbon::now();
        $startThisMonth = $now->copy()->startOfMonth()->toDateString();
        $endThisMonth = $now->copy()->endOfMonth()->toDateString();

        $startLastMonth = $now->copy()->subMonth()->startOfMonth()->toDateString();
        $endLastMonth = $now->copy()->subMonth()->endOfMonth()->toDateString();

        // 1 Single Query dengan Conditional Aggregation (Performa tinggi di level MySQL)
        $stat = KegiatanPemuda::query()
            ->selectRaw("
                COUNT(CASE WHEN tanggal_mulai BETWEEN ? AND ? THEN 1 END) as total_bulan_ini,
                COUNT(CASE WHEN tanggal_mulai BETWEEN ? AND ? THEN 1 END) as total_bulan_lalu
            ", [$startThisMonth, $endThisMonth, $startLastMonth, $endLastMonth])
            ->first();

        $totalBulanIni = (int) ($stat->total_bulan_ini ?? 0);
        $totalBulanLalu = (int) ($stat->total_bulan_lalu ?? 0);

        // Hitung Delta Persentase
        if ($totalBulanLalu === 0) {
            $persentase = $totalBulanIni > 0 ? 100.0 : 0.0;
            $status = $totalBulanIni > 0 ? 'Meningkat' : 'Stabil';
        } else {
            $selisih = $totalBulanIni - $totalBulanLalu;
            $persentase = round(($selisih / $totalBulanLalu) * 100, 2);
            $status = $persentase > 0 ? 'Meningkat' : ($persentase < 0 ? 'Menurun' : 'Stabil');
        }

        return [
            'periode_bulan_ini' => $now->translatedFormat('F Y'),
            'periode_bulan_lalu' => $now->copy()->subMonth()->translatedFormat('F Y'),
            'total_bulan_ini' => $totalBulanIni,
            'total_bulan_lalu' => $totalBulanLalu,
            'selisih' => $totalBulanIni - $totalBulanLalu,
            'persentase_perubahan' => abs($persentase),
            'formatted_persentase' => ($persentase >= 0 ? '+' : '') . $persentase . '%',
            'status' => $status,
        ];
    }

    /**
     * 2. Partisipasi Peserta per Kecamatan (Untuk visualisasi Bar Chart di React)
     */
    public function getPartisipasiPerKecamatan(?int $year = null): array
    {
        $year = $year ?? Carbon::now()->year;

        // LEFT JOIN untuk memastikan seluruh 5 kecamatan tetap muncul meski kegiatannya 0
        $data = Kecamatan::query()
            ->leftJoin('kegiatan_pemudas', function ($join) use ($year) {
                $join->on('kecamatans.id', '=', 'kegiatan_pemudas.kecamatan_id')
                     ->whereYear('kegiatan_pemudas.tanggal_mulai', '=', $year);
            })
            ->select([
                'kecamatans.id as kecamatan_id',
                'kecamatans.nama_kecamatan',
                'kecamatans.jumlah_pemuda_terdata',
                DB::raw('COUNT(kegiatan_pemudas.id) as total_kegiatan'),
                DB::raw('COALESCE(SUM(kegiatan_pemudas.jumlah_peserta_total), 0) as total_peserta'),
                DB::raw('COALESCE(SUM(kegiatan_pemudas.jumlah_peserta_pemuda), 0) as total_peserta_pemuda'),
            ])
            ->groupBy('kecamatans.id', 'kecamatans.nama_kecamatan', 'kecamatans.jumlah_pemuda_terdata')
            ->orderBy('total_peserta_pemuda', 'DESC')
            ->get();

        // Transformasi rasio keaktifan
        $result = $data->map(function ($item) {
            $rasioPartisipasi = $item->total_peserta > 0
                ? round(($item->total_peserta_pemuda / $item->total_peserta) * 100, 2)
                : 0.0;

            return [
                'kecamatan_id' => $item->kecamatan_id,
                'nama_kecamatan' => $item->nama_kecamatan,
                'pemuda_terdata' => (int) $item->jumlah_pemuda_terdata,
                'total_kegiatan' => (int) $item->total_kegiatan,
                'total_peserta' => (int) $item->total_peserta,
                'total_peserta_pemuda' => (int) $item->total_peserta_pemuda,
                'rasio_partisipasi_pct' => $rasioPartisipasi,
            ];
        });

        return [
            'tahun_evaluasi' => $year,
            'rekapitulasi_wilayah' => $result,
        ];
    }

    /**
     * 3. Tren Partisipasi Bulanan (Januari - Desember) untuk Line / Area Chart
     */
    public function getTrenBulanan(?int $year = null): array
    {
        $year = $year ?? Carbon::now()->year;
        $monthExpression = DB::connection()->getDriverName() === 'sqlite'
            ? "CAST(strftime('%m', tanggal_mulai) AS INTEGER)"
            : 'MONTH(tanggal_mulai)';

        $monthlyData = KegiatanPemuda::query()
            ->whereYear('tanggal_mulai', $year)
            ->selectRaw("\n
                {$monthExpression} as bulan,
                COUNT(id) as total_kegiatan,
                COALESCE(SUM(jumlah_peserta_total), 0) as total_peserta,
                COALESCE(SUM(jumlah_peserta_pemuda), 0) as total_peserta_pemuda
            ")
            ->groupByRaw($monthExpression)
            ->get()
            ->keyBy('bulan');

        $bulanNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
        $series = [];

        for ($m = 1; $m <= 12; $m++) {
            $record = $monthlyData->get($m);
            $series[] = [
                'bulan_angka' => $m,
                'bulan_nama' => $bulanNames[$m - 1],
                'total_kegiatan' => (int) ($record->total_kegiatan ?? 0),
                'total_peserta' => (int) ($record->total_peserta ?? 0),
                'total_peserta_pemuda' => (int) ($record->total_peserta_pemuda ?? 0),
            ];
        }

        return [
            'tahun' => $year,
            'tren_bulanan' => $series,
        ];
    }

    /**
     * 4. Distribusi Bidang Minat untuk Donut / Pie Chart
     */
    public function getDistribusiBidang(?int $year = null): array
    {
        $query = KegiatanPemuda::query();
        if ($year) {
            $query->whereYear('tanggal_mulai', $year);
        }

        $distribution = $query->select(
            'bidang_kegiatan', 
            DB::raw('COUNT(*) as total_kegiatan'), 
            DB::raw('COALESCE(SUM(jumlah_peserta_pemuda), 0) as total_pemuda')
        )
        ->groupBy('bidang_kegiatan')
        ->orderByDesc('total_pemuda')
        ->get();

        return [
            'tahun' => $year ?? Carbon::now()->year,
            'distribusi_bidang' => $distribution,
        ];
    }
}
