const API_BASE_URL = 'http://127.0.0.1:5000/api/v1';

const handleErrorResponse = (response, defaultMsg) => {
  return response.json().then((errBody) => {
    const detailError = errBody.errors
      ? Object.values(errBody.errors).flat().join(', ')
      : errBody.message;
    throw new Error(detailError || `${defaultMsg} (Status: ${response.status})`);
  });
};

// 1. READ: Ambil Daftar Lahan (Relasi 1:N)
export const fetchLahanList = () => {
  return fetch(`${API_BASE_URL}/lahan`, {
    method: 'GET',
    headers: { 'Accept': 'application/json' }
  }).then((response) => {
    if (!response.ok) return handleErrorResponse(response, 'Gagal memuat data lahan');
    return response.json();
  });
};

// 2. READ: Ambil Seluruh Data Tanaman (Untuk Ringkasan Statistik)
export const fetchAllTanaman = () => {
  return fetch(`${API_BASE_URL}/tanaman`, {
    method: 'GET',
    headers: { 'Accept': 'application/json' }
  }).then((response) => {
    if (!response.ok) return handleErrorResponse(response, 'Gagal memuat statistik tanaman');
    return response.json();
  });
};

// 3. READ + QUERY PARAMS + PAGINATION + FILTER NAMA/JENIS/LAHAN
export const fetchPaginatedTanaman = (page = 1, perPage = 5, search = '', lahanId = '', lahanMap = {}) => {
  const params = new URLSearchParams({
    page: page,
    per_page: perPage,
    search: search.trim()
  });

  if (lahanId) {
    params.append('lahan_id', lahanId);
  }

  return fetch(`${API_BASE_URL}/tanaman?${params.toString()}`, {
    method: 'GET',
    headers: { 'Accept': 'application/json' }
  })
    .then((response) => {
      if (!response.ok) return handleErrorResponse(response, 'Gagal memuat katalog tanaman');
      return response.json();
    })
    .then((envelope) => {
      if (envelope.pagination) {
        return envelope;
      }

      let items = envelope.data || [];
      const keyword = search.trim().toLowerCase();

      if (lahanId) {
        items = items.filter((item) => String(item.lahan_id) === String(lahanId));
      }

      if (keyword) {
        items = items.filter((item) => {
          const namaTanaman = (item.nama_tanaman || '').toLowerCase();
          const jenisTanaman = (item.jenis || '').toLowerCase();
          const namaLahan = (lahanMap[item.lahan_id] || '').toLowerCase();

          return (
            namaTanaman.includes(keyword) ||
            jenisTanaman.includes(keyword) ||
            namaLahan.includes(keyword)
          );
        });
      }

      const totalItems = items.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
      const safePage = Math.min(Math.max(1, page), totalPages);
      const startIndex = (safePage - 1) * perPage;
      const paginatedItems = items.slice(startIndex, startIndex + perPage);

      return {
        status: envelope.status,
        data: paginatedItems,
        pagination: {
          current_page: safePage,
          per_page: perPage,
          total_items: totalItems,
          total_pages: totalPages
        }
      };
    });
};

// 4. CREATE (POST): Tambah Data Tanaman Baru
export const createTanaman = (payload) => {
  return fetch(`${API_BASE_URL}/tanaman`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(payload)
  }).then((response) => {
    if (!response.ok) return handleErrorResponse(response, 'Gagal menambah tanaman');
    return response.json();
  });
};

// 5. UPDATE (PUT): Perbarui Data Tanaman Berdasarkan ID
export const updateTanamanById = (tanamanId, payload) => {
  return fetch(`${API_BASE_URL}/tanaman/${tanamanId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(payload)
  }).then((response) => {
    if (!response.ok) return handleErrorResponse(response, 'Gagal memperbarui tanaman');
    return response.json();
  });
};

// 6. DELETE: Hapus Data Tanaman Berdasarkan ID
export const deleteTanamanById = (tanamanId) => {
  return fetch(`${API_BASE_URL}/tanaman/${tanamanId}`, {
    method: 'DELETE',
    headers: { 'Accept': 'application/json' }
  }).then((response) => {
    if (!response.ok) return handleErrorResponse(response, 'Gagal menghapus tanaman');
    return response.json();
  });
};