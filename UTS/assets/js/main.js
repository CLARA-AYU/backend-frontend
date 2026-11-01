import { 
    getAllData, 
    addData, 
    updateData, 
    deleteData, 
    getDataById 
} from './modules/dataService.js';

const currentLahanData = getAllData();
console.log('--- DATA LAHAN JURAGANTANI ---');
console.log(currentLahanData);

import { 
    renderDashboardList, 
    renderKatalogCards 
} from './modules/uiRenderer.js';

import { 
    validateLahanForm 
} from './modules/formValidator.js';

document.addEventListener('DOMContentLoaded', () => { 

    const dataForm = document.getElementById('dataForm');
    const dataListContainer = document.getElementById('dataListContainer');
    const searchInput = document.getElementById('searchInput');
    const btnCancel = document.getElementById('btnCancel');
    const btnSave = document.getElementById('btnSave');

    if (dataForm && dataListContainer) {
        
        let currentLahanData = getAllData();
        renderDashboardList(currentLahanData, dataListContainer);

        const resetForm = () => {
            dataForm.reset();
            
            const dataIdInput = document.getElementById('dataId');
            if (dataIdInput) dataIdInput.value = '';
            if (btnSave) btnSave.textContent = 'Simpan Data';
            if (btnCancel) btnCancel.hidden = true;

            const errorDisplays = dataForm.querySelectorAll('.error-text');
            errorDisplays.forEach((el) => {
                el.textContent = '';
            });

            const formGroups = dataForm.querySelectorAll('.form-group');
            formGroups.forEach((group) => {
                group.classList.remove('has-error', 'has-success');
            });
        };

        dataForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const dataId = document.getElementById('dataId').value;
            const namaLahan = document.getElementById('namaLahan').value;
            const luasLahan = document.getElementById('luasLahan').value;
            const jenisTanaman = document.getElementById('jenisTanaman').value;
            const statusLahan = document.getElementById('statusLahan').value;


            const validation = validateLahanForm(namaLahan, luasLahan, jenisTanaman, statusLahan);

            if (!validation.isValid) {
                document.getElementById('namaLahanError').textContent = validation.errors.namaLahan;
                document.getElementById('luasLahanError').textContent = validation.errors.luasLahan;
                document.getElementById('jenisTanamanError').textContent = validation.errors.jenisTanaman;
                document.getElementById('statusLahanError').textContent = validation.errors.statusLahan;
                return;
            }

            const formDataPayload = {
                namaLahan,
                luasLahan,
                jenisTanaman,
                statusLahan
            };

            if (dataId) {
                currentLahanData = updateData(dataId, formDataPayload);
            } else {
                currentLahanData = addData(formDataPayload);
            }

            console.log('--- DATA LAHAN TERBARU ---');
            console.log(currentLahanData);

            renderDashboardList(currentLahanData, dataListContainer);
            resetForm();

            const alertSuccess = document.getElementById('alertSuccess');
            if (alertSuccess) {
                alertSuccess.hidden = false;

                setTimeout(() => {
                    alertSuccess.hidden = true;
                }, 3000);
            }
           
        });

        dataListContainer.addEventListener('click', (event) => {
            const targetButton = event.target;
            const targetId = targetButton.dataset.id;

            if (!targetId) return;

            if (targetButton.classList.contains('btn-delete')) {
                const isConfirmed = confirm('Apakah kamu yakin ingin menghapus data lahan ini?');
                if (isConfirmed) {
                    currentLahanData = deleteData(targetId);

                    console.log('--- DATA SETELAH DIHAPUS ---');
                    console.log(currentLahanData);

                    renderDashboardList(currentLahanData, dataListContainer);
                }
            }

            if (targetButton.classList.contains('btn-edit')) {
                const itemToEdit = getDataById(targetId);

                if (itemToEdit) {
                    document.getElementById('dataId').value = itemToEdit.id;
                    document.getElementById('namaLahan').value = itemToEdit.namaLahan;
                    document.getElementById('luasLahan').value = itemToEdit.luasLahan;
                    document.getElementById('jenisTanaman').value = itemToEdit.jenisTanaman;
                    document.getElementById('statusLahan').value = itemToEdit.statusLahan;

                    btnSave.textContent = 'Perbarui Data';
                    if (btnCancel) btnCancel.hidden = false;
                }
            }
        });

        if (btnCancel) {
            btnCancel.addEventListener('click', () => {
                resetForm();
            });
        }

        if (searchInput) {
            searchInput.addEventListener('input', (event) => {
                const keyword = event.target.value.toLowerCase();
                const filteredList = currentLahanData.filter((item) => {
                    const matchNama = item.namaLahan.toLowerCase().includes(keyword);
                    const matchTanaman = item.jenisTanaman.toLowerCase().includes(keyword);
                    return matchNama || matchTanaman;
                });

                renderDashboardList(filteredList, dataListContainer);
            });
        }
    }

    const katalogContainer = document.getElementById('katalogContainer');
    const filterStatus = document.getElementById('filterStatus');

    if (katalogContainer) {
        let katalogData = getAllData();
        renderKatalogCards(katalogData, katalogContainer);

        if (filterStatus) {
            filterStatus.addEventListener('change', (event) => {
                const selectedStatus = event.target.value;

                if (selectedStatus === 'Semua') {
                    renderKatalogCards(katalogData, katalogContainer);
                } else {
                    const filteredKatalog = katalogData.filter(item => item.statusLahan === selectedStatus);
                    renderKatalogCards(filteredKatalog, katalogContainer);
                }
            });
        }
    }
});