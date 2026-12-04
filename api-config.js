// Konfigurasi Terpusat API Google Apps Script (Database Google Sheets)
// Ganti URL di bawah ini dengan Web App URL dari hasil Deploy Google Apps Script Anda
const API_URL = 'https://script.google.com/macros/s/AKfycbwrtv3x46amfWBLIYdzNwmRFtLfoQyUy-K8CoqDJttdQt0MGg0Korb8wl4ShWkOGnEd/exec';

const SuratJalanAPI = {
    // Ambil semua data Surat Jalan dari Spreadsheet
    async getAll() {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error('Gagal mengambil data dari Spreadsheet');
        return await res.json();
    },

    // Ambil pengaturan password terbaru dari tab Config di Spreadsheet
    async getPasswords() {
        const res = await fetch(`${API_URL}?action=get_passwords`);
        const data = await res.json();
        if (!res.ok || data.success === false) {
            throw new Error(data.error || 'Gagal memuat pengaturan password');
        }
        return data.passwords; // { resepsionis, driver, pic }
    },

    // Simpan perubahan password (Resepsionis, Driver, PIC) ke Spreadsheet
    async updatePasswords(passwordsPayload) {
        const res = await fetch(`${API_URL}?action=update_passwords`, {
            method: 'POST',
            body: JSON.stringify(passwordsPayload)
        });
        const data = await res.json();
        if (!res.ok || data.success === false) {
            throw new Error(data.error || 'Gagal menyimpan pengaturan password');
        }
        return data;
    },

    // Resepsionis: Tambah data Surat Jalan baru
    async createItems(items) {
        const res = await fetch(`${API_URL}?action=create`, {
            method: 'POST',
            body: JSON.stringify(items)
        });
        const data = await res.json();
        if (!res.ok || data.success === false) {
            throw new Error(data.error || 'Gagal menyimpan ke Spreadsheet');
        }
        return data;
    },

    // Driver: Update status pengambilan barang (mendukung multi-scan IDs)
    async updateDriver(payload) {
        const res = await fetch(`${API_URL}?action=driver`, {
            method: 'POST',
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok || data.success === false) {
            throw new Error(data.error || 'Gagal update data Driver');
        }
        return data;
    },

    // Penerima: Konfirmasi terima barang & tanda tangan
    async updatePenerima(payload) {
        const res = await fetch(`${API_URL}?action=penerima`, {
            method: 'POST',
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok || data.success === false) {
            throw new Error(data.error || 'Gagal update data Penerima');
        }
        return data;
    }
};
