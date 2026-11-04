const STORAGE_KEY = 'Juragan_Tani_lahan_data';

const dummyData = [
    {
        id: '1',
        namaLahan: 'Hamparan Sumber Rejeki',
        luasLahan: '1.5',
        jenisTanaman: 'Padi Mamberamo',
        statusLahan: 'Siap Panen'
    },
    {
        id: '2',
        namaLahan: 'Agrowisata Tunas Makmur',
        luasLahan: '0.8',
        jenisTanaman: 'Jagung Manis',
        statusLahan: 'Masa Tanam'
    },
    {
        id: '3',
        namaLahan: 'Lembah Hijau Sentosa',
        luasLahan: '2.0',
        jenisTanaman: 'Kedelai Lokal',
        statusLahan: 'Persiapan Lahan'
    },
    {
        id: '4',
        namaLahan: 'Taman Naga Sejahtera',
        luasLahan: '1.2',
        jenisTanaman: 'Buah Naga Merah',
        statusLahan: 'Masa Tanam'
    },
    {
        id: '5',
        namaLahan: 'Bukit Cabe Wangi',
        luasLahan: '0.5',
        jenisTanaman: 'Cabai Rawit Merah',
        statusLahan: 'Siap Panen'
    },
    {
        id: '6',
        namaLahan: 'Bumi Bawang Permai',
        luasLahan: '0.7',
        jenisTanaman: 'Bawang Merah',
        statusLahan: 'Persiapan Lahan'
    },
    {
        id: '7',
        namaLahan: 'Lereng Kopi Nusantara',
        luasLahan: '3.0',
        jenisTanaman: 'Kopi Robusta',
        statusLahan: 'Masa Tanam'
    },
    {
        id: '8',
        namaLahan: 'Persawahan Puspa Tani',
        luasLahan: '1.8',
        jenisTanaman: 'Padi Mentik Wangi',
        statusLahan: 'Siap Panen'
    }
];

export function getAllData() {
    const rawData = localStorage.getItem(STORAGE_KEY);
    
    if (!rawData) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dummyData));
        return dummyData;
    }
    
    return JSON.parse(rawData);
}

export function addData(newItem) {
    const currentData = getAllData();

    const maxId = currentData.reduce((max, item) => {
        const idNum = parseInt(item.id, 10);
        return !isNaN(idNum) && idNum > max ? idNum : max;
    }, 0);

    const dataToSave = {
        id: (maxId + 1).toString(),
        ...newItem
    };

    const updatedData = [...currentData, dataToSave];
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
    return updatedData;
}
export function updateData(id, updatedItem) {
    const currentData = getAllData();
    const updatedData = currentData.map((item) => {
        if (item.id === id) {
            return { id, ...updatedItem };
        }
        return item;
    });
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
    return updatedData;
}

export function deleteData(id) {
    const currentData = getAllData();
    const filteredData = currentData.filter((item) => item.id !== id);
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredData));
    return filteredData;
}

export function getDataById(id) {
    const currentData = getAllData();
    return currentData.find((item) => item.id === id);
}