<?php

namespace App\Services;

use App\Models\SaranaPrasarana;
use Illuminate\Validation\ValidationException;

class TariffService
{
    public function catalog(): array
    {
        return json_decode(file_get_contents(resource_path('tariffs/perda-9-2025.json')), true, 512, JSON_THROW_ON_ERROR);
    }

    public function binding(SaranaPrasarana $facility): ?array
    {
        $binding = $this->catalog()['bindings'][$facility->id_sarana] ?? null;
        return $binding && in_array($facility->nama_fasilitas, $binding['expected_names'], true) ? $binding : null;
    }

    private function fail(string $message): void
    {
        throw ValidationException::withMessages(['tariff' => $message]);
    }

    /** Pure quote: no browser amount, duration or total is used. */
    public function estimate(array $input): array
    {
        $catalog = $this->catalog();
        $rule = collect($catalog['rules'])->firstWhere('id', $input['tariff_rule_id'] ?? '');
        if (!$rule) $this->fail('Tarif belum tersedia. Perlu verifikasi pengelola.');
        if ($rule['verification_status'] !== 'verified_table') $this->fail('Perlu verifikasi pengelola: periode penagihan paket belum jelas.');
        if (($input['tariff_version'] ?? '') !== $rule['version']) $this->fail('Versi tarif berubah. Muat ulang katalog.');
        $sessions = $input['sessions'] ?? [];
        if (!is_array($sessions) || count($sessions) < 1 || count($sessions) > 366) $this->fail('Isi 1–366 sesi pemakaian.');
        $unit = $rule['unit'];
        $dates = []; $seen = []; $weeks = [];
        foreach ($sessions as $session) {
            $date = $session['date'] ?? '';
            $parsed = \DateTimeImmutable::createFromFormat('!Y-m-d', $date, new \DateTimeZone('Asia/Jakarta'));
            if (!$parsed || $parsed->format('Y-m-d') !== $date) $this->fail('Tanggal sesi tidak valid.');
            $start = $this->minutes($session['start'] ?? '');
            $end = $this->minutes($session['end'] ?? '');
            if ($end <= $start) $this->fail('Sesi harus berakhir pada hari yang sama setelah waktu mulai.');
            $weekday = (int) $parsed->format('N');
            if (($rule['day_category'] === 'weekday' && $weekday > 5) || ($rule['day_category'] === 'weekend' && $weekday < 6)) $this->fail('Kategori hari tidak sesuai tarif.');
            if ($rule['time']) {
                [$a, $b] = array_map(fn($t) => $this->minutes($t), $rule['time']);
                if ($start < $a || $end > $b) $this->fail('Perlu verifikasi pengelola: penggunaan lintas rentang tarif.');
                if ($unit === 'day_window' && ($start !== $a || $end !== $b)) $this->fail('Pilih paket waktu utuh; penggunaan sebagian paket perlu verifikasi pengelola.');
            }
            $required = ['court_2h'=>120,'match_90'=>90,'day_12h'=>720][$unit] ?? ($rule['frequency']['minutes'] ?? null);
            if ($required && $end - $start !== $required) $this->fail('Durasi sesi tidak sesuai paket, tanpa prorata atau pembulatan.');
            foreach ($seen[$date] ?? [] as [$s, $e]) if ($start < $e && $end > $s) $this->fail('Sesi dalam pengajuan saling bertabrakan.');
            $seen[$date][] = [$start, $end];
            $dates[$date] = true;
            $week = $parsed->format('o-W');
            $weeks[$week] = ($weeks[$week] ?? 0) + 1;
        }
        if ($rule['frequency'] && max($weeks) > $rule['frequency']['weekly']) $this->fail('Jadwal melebihi frekuensi latihan paket.');
        $positive = function ($key) use ($input) {
            $v = filter_var($input[$key] ?? null, FILTER_VALIDATE_INT);
            if ($v === false || $v < 1 || $v > 100000) $this->fail('Jumlah unit wajib bilangan bulat positif: '.$key);
            return $v;
        };
        $days = count($dates);
        if (in_array($unit, ['day','court_day','person_day','day_window','day_12h'], true) && $days !== count($sessions)) $this->fail('Satu sesi per hari untuk tarif harian; beberapa sesi perlu verifikasi pengelola.');
        if ($unit === 'person' && count($sessions) !== 1) $this->fail('Tiket per orang menggunakan satu kunjungan per pengajuan.');
        switch ($unit) {
            case 'person': $units = $positive('ticket_people'); break;
            case 'person_day': $units = $positive('ticket_people') * $days; break;
            case 'court_day': $units = $positive('courts') * $days; break;
            case 'court_2h': $units = $positive('courts') * count($sessions); break;
            case 'court_month': $units = $positive('courts') * $positive('periods'); break;
            case 'month': $units = $positive('periods'); break;
            case 'match': case 'match_90': $units = count($sessions); break;
            case 'day': case 'day_window': case 'day_12h': $units = $days; break;
            default: $this->fail('Satuan belum didukung; perlu verifikasi pengelola.');
        }
        $monthly = in_array($unit, ['month','court_month'], true);
        if ($rule['amount'] * $units > 9999999999999) $this->fail('Jumlah pemakaian melampaui batas nominal penyimpanan.');
        return ['rule' => $rule, 'units' => $units, 'base_amount' => $rule['amount'], 'total' => $rule['amount'] * $units,
            'unit_label' => $rule['unit_label'], 'sessions' => $sessions, 'parameters' => array_intersect_key($input, array_flip(['ticket_people','courts','periods','period_definitions'])),
            'status' => $monthly ? 'needs_verification' : 'validated',
            'message' => $monthly ? 'Estimasi paket bulanan; batas periode dan kelengkapan sesi perlu verifikasi pengelola.' : 'Dihitung ulang oleh server',
            'timezone' => 'Asia/Jakarta'];
    }

    public function official(SaranaPrasarana $facility, array $input): array
    {
        $binding = $this->binding($facility);
        if (!$binding || !in_array($input['tariff_rule_id'] ?? '', $binding['rule_ids'], true)) $this->fail('Perlu verifikasi pengelola: ID fasilitas belum dipetakan ke aturan tarif ini.');
        $quote = $this->estimate($input);
        if ($quote['status'] !== 'validated') $this->fail($quote['message']);
        return $quote;
    }

    private function minutes(string $time): int
    {
        if (!preg_match('/^(?:[01]\d|2[0-3]):[0-5]\d$/D', $time)) $this->fail('Waktu harus HH:mm WIB.');
        return ((int) substr($time, 0, 2)) * 60 + (int) substr($time, 3, 2);
    }
}
