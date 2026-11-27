import {
  fetchLahanList,
  fetchPaginatedTanaman,
  createTanaman,
  updateTanamanById,
  deleteTanamanById
} from './api_service.js';

let currentPage = 1;
const perPage = 5;
let currentSearch = '';
let currentLahanId = '';
let lahanMap = {};
let currentItemsCache = [];

const tbodyEl = document.getElementById('admin-tanaman-tbody');
const formEl = document.getElementById('tanaman-form');
const formTitleEl = document.getElementById('form-title');
const editIdEl = document.getElementById('edit-tanaman-id');
const btnSubmitForm = document.getElementById('btn-submit-form');
const btnCancelEdit = document.getElementById('btn-cancel-edit');
const lahanSelectEl = document.getElementById('lahan_id');
const filterLahanEl = document.getElementById('filter-lahan');
const searchInputEl = document.getElementById('search-input');
const feedbackEl = document.getElementById('feedback-msg');
const pageInfoEl = document.getElementById('pagination-info');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

// 1. Memuat Opsi Lahan untuk Form Input & Dropdown Filter
const loadLahanOptions = () => {
  return fetchLahanList()
    .then((res) => {
      const listLahan = res.data || [];
      lahanSelectEl.innerHTML = '<option value="">-- Pilih Lokasi Lahan --</option>';
      filterLahanEl.innerHTML = '<option value="">Semua Lokasi Lahan</option>';
      lahanMap = {};

      listLahan.forEach((lahan) => {
        lahanMap[lahan.id] = lahan.lokasi;
        const label = `Lahan #${lahan.id} - ${lahan.lokasi}`;

        const optInput = document.createElement('option');
        optInput.value = lahan.id;
        optInput.textContent = label;
        lahanSelectEl.appendChild(optInput);

        const optFilter = document.createElement('option');
        optFilter.value = lahan.id;
        optFilter.textContent = label;
        filterLahanEl.appendChild(optFilter);
      });
    })
    .catch((err) => {
      lahanSelectEl.innerHTML = `<option value="">Gagal memuat lahan (${err.message})</option>`;
    });
};

// 2. READ: Render Tabel Admin
const loadAdminCatalog = () => {
  fetchPaginatedTanaman(currentPage, perPage, currentSearch, currentLahanId, lahanMap)
    .then((envelope) => {
      const items = envelope.data || [];
      currentItemsCache = items;
      const meta = envelope.pagination;

      tbodyEl.innerHTML = '';

      if (items.length === 0) {
        tbodyEl.innerHTML = '<tr><td colspan="6">Tidak ada data tanaman ditemukan.</td></tr>';
      } else {
        items.forEach((item) => {
          const namaLahan = lahanMap[item.lahan_id] || `Lahan ID #${item.lahan_id}`;
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td>#${item.id}</td>
            <td><strong>${item.nama_tanaman}</strong></td>
            <td>${item.jenis}</td>
            <td><span class="badge">${namaLahan}</span></td>
            <td>${Number(item.jumlah_pohon).toLocaleString('id-ID')} pohon</td>
            <td>
              <button class="btn-edit" data-id="${item.id}">Edit</button>
              <button class="btn-del" data-id="${item.id}">Hapus</button>
            </td>
          `;
          tbodyEl.appendChild(tr);
        });
      }

      if (meta) {
        pageInfoEl.textContent = `Halaman ${meta.current_page} dari ${meta.total_pages || 1} (Total: ${meta.total_items} item)`;
        btnPrev.disabled = meta.current_page <= 1;
        btnNext.disabled = meta.current_page >= meta.total_pages;
      }
    })
    .catch((err) => {
      tbodyEl.innerHTML = `<tr><td colspan="6" style="color:#dc2626;">Gagal terhubung ke API: ${err.message}</td></tr>`;
    });
};

// Reset Form ke Mode Tambah (POST)
const resetFormMode = () => {
  formEl.reset();
  editIdEl.value = '';
  formTitleEl.textContent = '1. Tambah Data Tanaman Baru (POST)';
  btnSubmitForm.textContent = 'Simpan Data (POST)';
  btnCancelEdit.classList.add('hidden');
};

btnCancelEdit.addEventListener('click', () => {
  resetFormMode();
  feedbackEl.textContent = '';
});

// 3. CREATE (POST) & UPDATE (PUT)
formEl.addEventListener('submit', (e) => {
  e.preventDefault();

  const editId = editIdEl.value;
  const payload = {
    lahan_id: Number(lahanSelectEl.value),
    nama_tanaman: document.getElementById('nama_tanaman').value.trim(),
    jenis: document.getElementById('jenis').value.trim(),
    jumlah_pohon: Number(document.getElementById('jumlah_pohon').value)
  };

  if (editId) {
    updateTanamanById(editId, payload)
      .then((res) => {
        feedbackEl.style.color = '#2d5228';
        feedbackEl.textContent = `✓ ${res.message || 'Data tanaman berhasil diperbarui'} (ID: #${editId})`;
        resetFormMode();
        loadAdminCatalog();
      })
      .catch((err) => {
        feedbackEl.style.color = '#dc2626';
        feedbackEl.textContent = `✗ Error Update: ${err.message}`;
      });
  } else {
    createTanaman(payload)
      .then((res) => {
        feedbackEl.style.color = '#2d5228';
        feedbackEl.textContent = `✓ ${res.message || 'Data tanaman berhasil ditambahkan'} (ID: #${res.data.id})`;
        resetFormMode();
        currentPage = 1;
        loadAdminCatalog();
      })
      .catch((err) => {
        feedbackEl.style.color = '#dc2626';
        feedbackEl.textContent = `✗ Error Tambah: ${err.message}`;
      });
  }
});

// 4. Event Tombol Edit & Hapus (DELETE)
tbodyEl.addEventListener('click', (e) => {
  const id = e.target.getAttribute('data-id');
  if (!id) return;

  if (e.target.classList.contains('btn-edit')) {
    const selected = currentItemsCache.find((item) => String(item.id) === String(id));
    if (selected) {
      editIdEl.value = selected.id;
      lahanSelectEl.value = selected.lahan_id;
      document.getElementById('nama_tanaman').value = selected.nama_tanaman;
      document.getElementById('jenis').value = selected.jenis;
      document.getElementById('jumlah_pohon').value = selected.jumlah_pohon;

      formTitleEl.textContent = `1. Edit Data Tanaman #${selected.id} (PUT)`;
      btnSubmitForm.textContent = 'Update Data (PUT)';
      btnCancelEdit.classList.remove('hidden');
      feedbackEl.textContent = '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  if (e.target.classList.contains('btn-del')) {
    if (confirm(`Yakin ingin menghapus tanaman ID #${id}?`)) {
      deleteTanamanById(id)
        .then(() => {
          if (editIdEl.value === id) resetFormMode();
          loadAdminCatalog();
        })
        .catch((err) => alert(err.message));
    }
  }
});

// 5. Filter, Search, & Pagination
filterLahanEl.addEventListener('change', () => {
  currentLahanId = filterLahanEl.value;
  currentPage = 1;
  loadAdminCatalog();
});

document.getElementById('btn-search').addEventListener('click', () => {
  currentSearch = searchInputEl.value;
  currentPage = 1;
  loadAdminCatalog();
});

searchInputEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    currentSearch = searchInputEl.value;
    currentPage = 1;
    loadAdminCatalog();
  }
});

document.getElementById('btn-reset').addEventListener('click', () => {
  searchInputEl.value = '';
  filterLahanEl.value = '';
  currentSearch = '';
  currentLahanId = '';
  currentPage = 1;
  loadAdminCatalog();
});

btnPrev.addEventListener('click', () => {
  if (currentPage > 1) {
    currentPage--;
    loadAdminCatalog();
  }
});

btnNext.addEventListener('click', () => {
  currentPage++;
  loadAdminCatalog();
});

document.addEventListener('DOMContentLoaded', async () => {
  await loadLahanOptions();
  loadAdminCatalog();
});