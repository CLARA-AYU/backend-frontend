import {
  fetchLahanList,
  fetchAllTanaman,
  fetchPaginatedTanaman
} from './api_service.js';

let currentPage = 1;
const perPage = 5;
let currentSearch = '';
let currentLahanId = '';
let lahanMap = {};

const tbodyEl = document.getElementById('user-tanaman-tbody');
const filterLahanEl = document.getElementById('filter-lahan');
const searchInputEl = document.getElementById('search-input');
const pageInfoEl = document.getElementById('pagination-info');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

const loadSummaryAndLahan = async () => {
  try {
    const [lahanRes, allTanamanRes] = await Promise.all([
      fetchLahanList(),
      fetchAllTanaman()
    ]);

    const listLahan = lahanRes.data || [];
    const listTanaman = allTanamanRes.data || [];

    lahanMap = {};
    filterLahanEl.innerHTML = '<option value="">Semua Lokasi Lahan</option>';

    listLahan.forEach((lahan) => {
      lahanMap[lahan.id] = lahan.lokasi;
      const opt = document.createElement('option');
      opt.value = lahan.id;
      opt.textContent = `Lahan #${lahan.id} - ${lahan.lokasi}`;
      filterLahanEl.appendChild(opt);
    });

    const totalPohon = listTanaman.reduce((sum, item) => sum + Number(item.jumlah_pohon || 0), 0);
    document.getElementById('stat-total-lahan').textContent = listLahan.length;
    document.getElementById('stat-total-tanaman').textContent = listTanaman.length;
    document.getElementById('stat-total-pohon').textContent = totalPohon.toLocaleString('id-ID');
  } catch (err) {
    console.error('Gagal memuat ringkasan:', err);
  }
};

const loadUserCatalog = () => {
  fetchPaginatedTanaman(currentPage, perPage, currentSearch, currentLahanId, lahanMap)
    .then((envelope) => {
      const items = envelope.data || [];
      const meta = envelope.pagination;

      tbodyEl.innerHTML = '';

      if (items.length === 0) {
        tbodyEl.innerHTML = '<tr><td colspan="5">Tidak ada data tanaman ditemukan.</td></tr>';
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
      tbodyEl.innerHTML = `<tr><td colspan="5" style="color:#dc2626;">Gagal terhubung ke API: ${err.message}</td></tr>`;
    });
};

filterLahanEl.addEventListener('change', () => {
  currentLahanId = filterLahanEl.value;
  currentPage = 1;
  loadUserCatalog();
});

document.getElementById('btn-search').addEventListener('click', () => {
  currentSearch = searchInputEl.value;
  currentPage = 1;
  loadUserCatalog();
});

searchInputEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    currentSearch = searchInputEl.value;
    currentPage = 1;
    loadUserCatalog();
  }
});

searchInputEl.addEventListener('input', () => {
  currentSearch = searchInputEl.value;
  currentPage = 1;
  loadUserCatalog();
});

document.getElementById('btn-reset').addEventListener('click', () => {
  searchInputEl.value = '';
  filterLahanEl.value = '';
  currentSearch = '';
  currentLahanId = '';
  currentPage = 1;
  loadUserCatalog();
});

btnPrev.addEventListener('click', () => {
  if (currentPage > 1) {
    currentPage--;
    loadUserCatalog();
  }
});

btnNext.addEventListener('click', () => {
  currentPage++;
  loadUserCatalog();
});

document.addEventListener('DOMContentLoaded', async () => {
  await loadSummaryAndLahan();
  loadUserCatalog();
});