<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateSaranaPrasaranasTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('sarana_prasaranas', function (Blueprint $table) {
            $table->id();
            $table->string('id_sarana')->unique(); // e.g., SAR-001
            $table->string('nama_fasilitas');
            $table->string('jenis_fasilitas')->nullable();
            $table->string('tipe')->nullable();
            $table->string('lokasi');
            $table->string('kecamatan')->nullable();
            $table->integer('kapasitas')->default(0);
            $table->string('kondisi')->nullable();
            $table->string('status')->nullable();
            $table->decimal('tarif_per_jam', 15, 2)->nullable();
            $table->text('fasilitas_pendukung')->nullable();
            $table->string('penanggung_jawab');
            $table->string('kontak_pj')->nullable();
            $table->text('keterangan')->nullable();
            $table->string('dokumentasi_url')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('sarana_prasaranas');
    }
}
