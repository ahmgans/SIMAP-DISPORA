<?php

namespace App\Services;

use Illuminate\Validation\ValidationException;

class ModulePayloadValidator
{
    public function validate(array $payload): array
    {
        // Legacy snapshots still contain these lists; their dedicated REST
        // endpoints are authoritative. Never persist them through this API.
        unset($payload['pegawaiList'], $payload['saranaList'], $payload['peminjamanList']);
        $schema = json_decode(file_get_contents(resource_path('module-schema.json')), true, 512, JSON_THROW_ON_ERROR);
        foreach ($payload as $module => &$value) {
            $path = 'payload.'.$module;
            if ($module === 'activePeriode') {
                $this->check(is_string($value) && preg_match('/^\d{4}-S[12]$/D', $value), $path, 'Periode harus berformat YYYY-S1 atau YYYY-S2.');
                continue;
            }
            $this->check(isset($schema[$module]), $path, 'Modul tidak diizinkan.');
            if ($module === 'thresholds') {
                $this->record($value, $schema[$module], $path);
                foreach ($value as $number) $this->check($number >= 0 && $number <= 100, $path, 'Ambang harus antara 0 dan 100.');
                continue;
            }
            $this->check(is_array($value) && array_is_list($value) && count($value) <= 10000, $path, 'Modul harus berupa daftar maksimal 10000 record.');
            $ids = [];
            $idField = array_key_first($schema[$module]);
            // Some interfaces declare an optional descriptor before their ID.
            foreach ($schema[$module] as $field => $rule) {
                if (str_starts_with($field, 'id_') && $rule['required']) { $idField = $field; break; }
            }
            foreach ($value as $index => &$record) {
                // These counters were added after the first persisted snapshots.
                if ($module === 'kegiatanOlahragaList' && is_array($record)) {
                    foreach (['jumlah_peserta_perempuan', 'jumlah_peserta_laki_laki', 'jumlah_atlet_perempuan', 'jumlah_atlet_laki_laki'] as $counter) {
                        if (!array_key_exists($counter, $record)) $record[$counter] = 0;
                    }
                }
                $this->record($record, $schema[$module], "$path.$index");
                $id = $record[$idField];
                $this->check(is_string($id) && trim($id) !== '' && strlen($id) <= 100 && !isset($ids[$id]), "$path.$index.$idField", 'ID wajib unik, tidak kosong, dan maksimal 100 karakter.');
                $ids[$id] = true;
            }
            unset($record);
        }
        unset($value);
        return $payload;
    }

    private function record(&$record, array $fields, string $path): void
    {
        $this->check(is_array($record) && !array_is_list($record), $path, 'Record harus berupa objek.');
        foreach ($fields as $field => $rule) {
            $exists = array_key_exists($field, $record);
            $this->check(!$rule['required'] || $exists, "$path.$field", 'Field wajib tersedia.');
            // Laravel converts empty form strings to null before validation.
            if ($exists && $record[$field] === null && $rule['type'] === 'string') $record[$field] = '';
            if ($exists) $this->value($record[$field], $rule, "$path.$field");
        }
        foreach ($record as $field => $value) {
            $this->check(isset($fields[$field]), "$path.$field", 'Field tidak diizinkan.');
        }
    }

    private function value($value, array $rule, string $path): void
    {
        $valid = match ($rule['type']) {
            'string' => is_string($value) && mb_strlen($value) <= (preg_match('/\.(path_file|file_surat|file_pendukung|dokumentasi|sertifikat_url)$/', $path) ? 15000000 : 20000),
            'number' => (is_int($value) || is_float($value)) && is_finite((float) $value),
            'array' => is_array($value) && array_is_list($value) && count($value) <= 10000,
            default => false,
        };
        $this->check($valid, $path, 'Tipe atau ukuran nilai tidak sesuai kontrak modul.');
        if ($rule['type'] === 'array') foreach ($value as $i => $item) $this->value($item, $rule['items'], "$path.$i");
    }

    private function check(bool $valid, string $path, string $message): void
    {
        if (!$valid) throw ValidationException::withMessages([$path => $message]);
    }
}
