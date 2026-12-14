<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreatePegawaisTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('pegawais', function (Blueprint $table) {
            $table->id();
            $table->string('id_pegawai')->unique();
            $table->string('nip')->nullable();
            $table->string('nama');
            $table->string('jabatan');
            $table->string('unit_kerja')->nullable();
            $table->string('bidang')->nullable();
            $table->string('sub_bidang')->nullable();
            $table->string('pangkat_golongan')->nullable();
            $table->string('status_kepegawaian')->nullable();
            $table->integer('tahun_masuk')->nullable();
            $table->date('tanggal_masuk')->nullable();
            $table->string('no_hp')->nullable();
            $table->string('email')->nullable();
            $table->text('keterangan')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('pegawais');
    }
}
