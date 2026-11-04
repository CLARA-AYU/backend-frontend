function getBadgeClass(status) {
    if (status === 'Persiapan Lahan') return 'badge-persiapan';
    if (status === 'Siap Panen') return 'badge-siap-panen';
    return 'badge-masa-tanam';
}

export function renderDashboardList(dataArray, containerElement) {

    containerElement.innerHTML = '';
    if (dataArray.length === 0) {
        containerElement.innerHTML = '<p class="empty-state">Belum ada data lahan yang terdaftar.</p>';
        return;
    }

    dataArray.forEach((item) => {
        const badgeClass = getBadgeClass(item.statusLahan);

        const cardHtml = `
            <article class="card-lahan">
                <div class="card-header">
                    <h3 class="card-title">${item.namaLahan}</h3>
                    <span class="badge ${badgeClass}">${item.statusLahan}</span>
                </div>
                <div class="card-info">
                    <p><strong>Komoditas:</strong> ${item.jenisTanaman}</p>
                    <p><strong>Luas Lahan:</strong> ${item.luasLahan} Hektar</p>
                </div>
                <div class="card-actions">
                    <button class="btn-edit" data-id="${item.id}">Edit</button>
                    <button class="btn-delete" data-id="${item.id}">Hapus</button>
                </div>
            </article>
        `;

        containerElement.innerHTML += cardHtml;
    });
}

export function renderKatalogCards(dataArray, containerElement) {
    containerElement.innerHTML = '';

    if (dataArray.length === 0) {
        containerElement.innerHTML = '<p class="empty-state">Tidak ada data lahan yang sesuai filter.</p>';
        return;
    }

    dataArray.forEach((item) => {
        const badgeClass = getBadgeClass(item.statusLahan);

        const cardHtml = `
            <article class="card-lahan">
                <div class="card-header">
                    <h3 class="card-title">${item.namaLahan}</h3>
                    <span class="badge ${badgeClass}">${item.statusLahan}</span>
                </div>
                <div class="card-info">
                    <p><strong>Komoditas:</strong> ${item.jenisTanaman}</p>
                    <p><strong>Luas Lahan:</strong> ${item.luasLahan} Hektar</p>
                </div>
            </article>
        `;

        containerElement.innerHTML += cardHtml;
    });
}