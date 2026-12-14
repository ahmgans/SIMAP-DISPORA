<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;

/**
 * Stores each application module as addressable database records instead of
 * one mutable JSON snapshot. The API response remains backwards compatible
 * while the frontend is migrated incrementally.
 */
class ModuleDataStore
{
    public const STATE_KEY = 'simap-global';

    public function read(): ?array
    {
        $state = DB::table('app_data_states')->where('key', self::STATE_KEY)->first();
        if (!$state) return null;

        $payload = [];
        $rows = DB::table('app_module_records')->orderBy('module')->orderBy('position')->get();
        foreach ($rows->groupBy('module') as $module => $records) {
            if ($records->first()->is_empty) {
                $payload[$module] = [];
                continue;
            }
            $decoded = $records->map(fn ($record) => json_decode($record->payload, true))->values()->all();
            $payload[$module] = $records->first()->is_collection ? $decoded : ($decoded[0] ?? null);
        }

        // Old clients used truncated timestamps for log IDs. Preserve every
        // entry while giving duplicate IDs a stable identity on the next save.
        $seenLogIds = [];
        foreach (($payload['logList'] ?? []) as $index => $log) {
            $id = $log['id_log'] ?? '';
            if (isset($seenLogIds[$id])) {
                $id = 'LOG-legacy-'.hash('sha256', $index.'|'.json_encode($log));
                $payload['logList'][$index]['id_log'] = $id;
            }
            $seenLogIds[$id] = true;
        }

        return [
            'payload' => $payload,
            'schema_version' => $state->schema_version,
            'version' => $state->version,
            'updated_at' => $state->updated_at,
        ];
    }

    public function write(array $payload, int $schemaVersion, ?int $expectedVersion, ?int $userId): ?array
    {
        $state = DB::table('app_data_states')->where('key', self::STATE_KEY)->lockForUpdate()->first();
        $currentVersion = $state ? (int) $state->version : 0;
        if ($expectedVersion !== null && $expectedVersion !== $currentVersion) return null;

        foreach ($payload as $module => $value) {
            DB::table('app_module_records')->where('module', $module)->delete();
            $isCollection = is_array($value) && array_is_list($value);
            $records = $isCollection ? $value : [$value];
            if ($isCollection && !$records) $records = [null];
            foreach ($records as $position => $record) {
                DB::table('app_module_records')->insert([
                    'module' => $module,
                    'record_key' => $this->recordKey($record, $position),
                    'position' => $position,
                    'is_collection' => $isCollection,
                    'is_empty' => $isCollection && $value === [],
                    'payload' => json_encode($record, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
                    'updated_by' => $userId,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }

        $values = [
            'schema_version' => $schemaVersion,
            'version' => $currentVersion + 1,
            'updated_by' => $userId,
            'updated_at' => now(),
        ];
        if ($state) DB::table('app_data_states')->where('key', self::STATE_KEY)->update($values);
        else DB::table('app_data_states')->insert(array_merge(['key' => self::STATE_KEY, 'created_at' => now()], $values));

        return ['version' => $currentVersion + 1, 'updated_at' => now()->toIso8601String()];
    }

    private function recordKey($record, int $position): string
    {
        if (is_array($record)) {
            foreach ($record as $key => $value) {
                if ((str_starts_with((string) $key, 'id_') || $key === 'id') && is_scalar($value)) {
                    return (string) $value;
                }
            }
        }
        return 'row-' . $position;
    }
}
