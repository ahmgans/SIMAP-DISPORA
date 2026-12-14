import { MonevRecord, Kegiatan, Prestasi, Pemuda } from '../types';

/**
 * Mengonversi array object menjadi format CSV yang siap didownload
 */
export function exportToCSV(filename: string, rows: Record<string, any>[]): void {
  if (!rows || !rows.length) {
    alert('Tidak ada data untuk diekspor.');
    return;
  }

  const separator = ',';
  const keys = Object.keys(rows[0]);
  const csvContent =
    keys.join(separator) +
    '\n' +
    rows
      .map((row) => {
        return keys
          .map((k) => {
            let cell = row[k] === null || row[k] === undefined ? '' : row[k];
            cell = cell instanceof Date ? cell.toLocaleString() : cell.toString();
            cell = cell.replace(/"/g, '""');
            if (cell.search(/("|,|\n)/g) >= 0) {
              cell = `"${cell}"`;
            }
            return cell;
          })
          .join(separator);
      })
      .join('\n');

  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Mengonversi data ke format JSON untuk backup/export
 */
export function exportToJSON(filename: string, data: any): void {
  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.json`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Mencetak Laporan Resmi DISPORA Kota Cirebon via window.print() dengan styling cetak siap A4
 */
export function printLaporanResmi(title: string, contentHtml: string): void {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Harap izinkan popup browser untuk mencetak laporan.');
    return;
  }

  const fullHtml = `
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <title>${title}</title>
      <style>
        @page {
          size: A4;
          margin: 20mm 15mm 20mm 15mm;
        }
        body {
          font-family: 'Times New Roman', Times, serif;
          color: #111;
          background: #fff;
          margin: 0;
          padding: 20px;
          line-height: 1.4;
        }
        .kop-surat {
          border-bottom: 3px double #000;
          padding-bottom: 12px;
          margin-bottom: 20px;
          text-align: center;
        }
        .kop-surat h4 {
          margin: 0;
          font-size: 14pt;
          font-weight: normal;
          text-transform: uppercase;
        }
        .kop-surat h3 {
          margin: 2px 0;
          font-size: 16pt;
          font-weight: bold;
          text-transform: uppercase;
        }
        .kop-surat h2 {
          margin: 2px 0;
          font-size: 18pt;
          font-weight: bold;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .kop-surat p {
          margin: 2px 0 0 0;
          font-size: 10pt;
          font-style: italic;
        }
        .judul-dokumen {
          text-align: center;
          margin: 25px 0 15px 0;
        }
        .judul-dokumen h1 {
          font-size: 14pt;
          text-transform: uppercase;
          text-decoration: underline;
          margin-bottom: 4px;
        }
        .judul-dokumen span {
          font-size: 11pt;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin: 15px 0;
          font-size: 10.5pt;
        }
        th, td {
          border: 1px solid #333;
          padding: 6px 8px;
          text-align: left;
        }
        th {
          background-color: #f0f0f0;
          text-align: center;
          font-weight: bold;
        }
        .watermark-demo {
          border: 1px dashed #c00;
          background-color: #fff5f5;
          color: #c00;
          padding: 8px;
          text-align: center;
          font-size: 9pt;
          font-weight: bold;
          margin-bottom: 15px;
        }
        .signature-section {
          margin-top: 40px;
          display: flex;
          justify-content: space-between;
          page-break-inside: avoid;
        }
        .sig-box {
          width: 250px;
          text-align: center;
          font-size: 11pt;
        }
        .sig-space {
          height: 70px;
        }
        @media print {
          .no-print { display: none; }
        }
      </style>
    </head>
    <body>
      <div class="kop-surat">
        <h4>Pemerintah Daerah Kota Cirebon</h4>
        <h2>Dinas Pemuda dan Olahraga</h2>
        <p>Jl. Wahidin Sudirohusodo No. 42 Kota Cirebon, Jawa Barat 45122 | Telp: (0231) 203891</p>
      </div>

      <div class="watermark-demo">
        DOKUMEN MONITORING & STATISTIK INTERNAL DISPORA KOTA CIREBON — SIMULASI PROTOTYPE
      </div>

      ${contentHtml}

      <div class="signature-section">
        <div class="sig-box">
          <p>Mengetahui,<br>Kepala Dinas Pemuda dan Olahraga<br>Kota Cirebon</p>
          <div class="sig-space"></div>
          <p>Nama: ____________________<br>NIP: ____________________</p>
        </div>
        <div class="sig-box">
          <p>Kota Cirebon, ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}<br>Petugas / Analis Data Monev</p>
          <div class="sig-space"></div>
          <p>Nama: ____________________<br>NIP: ____________________</p>
        </div>
      </div>

      <script>
        window.onload = function() {
          window.print();
        };
      </script>
    </body>
    </html>
  `;

  printWindow.document.open();
  printWindow.document.write(fullHtml);
  printWindow.document.close();
}
