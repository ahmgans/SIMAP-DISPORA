<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('app_data_states', function (Blueprint $table) {
            $table->string('key')->primary();
            $table->unsignedInteger('schema_version')->default(1);
            $table->unsignedBigInteger('version')->default(0);
            $table->foreignId('updated_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
        Schema::create('app_module_records', function (Blueprint $table) {
            $table->id();
            $table->string('module', 100)->index();
            $table->string('record_key', 191);
            $table->unsignedInteger('position')->default(0);
            $table->boolean('is_collection')->default(true);
            $table->boolean('is_empty')->default(false);
            $table->json('payload');
            $table->foreignId('updated_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->unique(['module', 'position']);
        });

        $snapshot = DB::table('app_snapshots')->where('key', 'simap-global')->first();
        if ($snapshot) {
            $payload = json_decode($snapshot->payload, true) ?: [];
            foreach ($payload as $module => $value) {
                $isCollection = is_array($value) && array_is_list($value);
                $records = $isCollection ? $value : [$value];
                if ($isCollection && !$records) $records = [null];
                foreach ($records as $position => $record) {
                    $recordKey = 'row-' . $position;
                    if (is_array($record)) foreach ($record as $key => $item) {
                        if (($key === 'id' || str_starts_with((string) $key, 'id_')) && is_scalar($item)) { $recordKey = (string) $item; break; }
                    }
                    DB::table('app_module_records')->insert([
                        'module' => $module, 'record_key' => $recordKey, 'position' => $position,
                        'is_collection' => $isCollection,
                        'is_empty' => $isCollection && $value === [],
                        'payload' => json_encode($record, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
                        'updated_by' => $snapshot->updated_by, 'created_at' => now(), 'updated_at' => now(),
                    ]);
                }
            }
            DB::table('app_data_states')->insert([
                'key' => 'simap-global', 'schema_version' => $snapshot->schema_version,
                'version' => $snapshot->version, 'updated_by' => $snapshot->updated_by,
                'created_at' => $snapshot->created_at, 'updated_at' => $snapshot->updated_at,
            ]);
        }

        DB::table('peminjaman_saranas')->whereNotNull('dokumen_pendukung')->orderBy('id')->each(function ($booking) {
            $documents = json_decode((string) $booking->dokumen_pendukung, true);
            if (!is_array($documents)) return;
            foreach ($documents as &$document) {
                $path = $document['path'] ?? null;
                if ($path && Storage::disk('public')->exists($path)) {
                    Storage::disk('local')->put($path, Storage::disk('public')->get($path));
                    Storage::disk('public')->delete($path);
                }
                unset($document['url']);
            }
            DB::table('peminjaman_saranas')->where('id', $booking->id)
                ->update(['dokumen_pendukung' => json_encode($documents, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('app_module_records');
        Schema::dropIfExists('app_data_states');
    }
};
