
// read and write to localStorage

function getRecords() {
  return JSON.parse(localStorage.getItem('kehadiran')) || [];
}

function saveRecords(records) {
  localStorage.setItem('kehadiran', JSON.stringify(records));
}

function addRecord(record) {
  const records = getRecords();
  record.id = Date.now();
  records.push(record);
  saveRecords(records);
}

function updateRecord(id, updatedData) {
  const records = getRecords().map(function(record) {
    return record.id === id ? Object.assign({}, updatedData, { id: id }) : record;
  });
  saveRecords(records);
}


// Validasi

function validateForm(data) {
  if (!data.nama)              return 'Nama wajib diisi';
  if (!data.alamat)            return 'Alamat wajib diisi';
  if (data.gender === '0')     return 'Jenis kelamin wajib dipilih';
  if (!data.tanggal)           return 'Tanggal wajib diisi';
  if (!data.jamMasuk)          return 'Jam masuk wajib diisi';
  if (!data.jamKeluar)         return 'Jam keluar wajib diisi';
  return null;
}


// state, render, pagination

const ROWS_PER_PAGE = 5;
let currentPage = 1;
let currentSort = '';

function renderTable(records) {
  const tbody = document.getElementById('tableBody');
  if (!tbody) return;

  if (records.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center text-muted">Belum ada data kehadiran.</td>
      </tr>`;
    return;
  }

  tbody.innerHTML = records.map(function(record) {
    const genderLabel = record.gender === '1' ? 'Laki-laki' : 'Perempuan';
    return `
      <tr>
        <td>${record.nama}</td>
        <td>${record.alamat}</td>
        <td>${genderLabel}</td>
        <td>${record.tanggal}</td>
        <td>${record.jamMasuk}</td>
        <td>${record.jamKeluar}</td>
        <td>
          <a href="form-absensi.html?id=${record.id}" class="btn btn-xs btn-warning">
            <i class="fa fa-pencil"></i> Edit
          </a>
          <button onclick="handleDelete(${record.id})" class="btn btn-xs btn-danger">
            <i class="fa fa-trash"></i> Hapus
          </button>
        </td>
      </tr>`;
  }).join('');
}

function renderPagination(totalRecords) {
  const pagination = document.getElementById('pagination');
  if (!pagination) return;

  const totalPages = Math.ceil(totalRecords / ROWS_PER_PAGE);

  const prevDisabled = currentPage === 1 ? 'disabled' : '';
  const nextDisabled = currentPage === totalPages || totalPages === 0 ? 'disabled' : '';

  const pageButtons = Array.from({ length: totalPages }, function(_, i) {
    const active = i + 1 === currentPage ? 'active' : '';
    return `<li class="page-item ${active}">
      <a class="page-link" href="#" onclick="changePage(${i + 1})">${i + 1}</a>
    </li>`;
  }).join('');

  pagination.innerHTML = `
    <li class="page-item ${prevDisabled}">
      <a class="page-link" href="#" onclick="changePage(${currentPage - 1})">Prev</a>
    </li>
    ${pageButtons}
    <li class="page-item ${nextDisabled}">
      <a class="page-link" href="#" onclick="changePage(${currentPage + 1})">Next</a>
    </li>`;
}

function refreshList() {
  let records = getRecords();

  if (currentSort) {
    records.sort(function(a, b) {
      return a[currentSort].localeCompare(b[currentSort]);
    });
  }

  renderPagination(records.length);

  const start = (currentPage - 1) * ROWS_PER_PAGE;
  renderTable(records.slice(start, start + ROWS_PER_PAGE));
}

function changePage(page) {
  const totalPages = Math.ceil(getRecords().length / ROWS_PER_PAGE);
  if (page < 1 || page > totalPages) return;
  currentPage = page;
  refreshList();
}

function handleDelete(id) {
  if (!confirm('Yakin ingin menghapus data ini?')) return;
  const records = getRecords().filter(function(r) { return r.id !== id; });
  saveRecords(records);
  const totalPages = Math.ceil(records.length / ROWS_PER_PAGE);
  if (currentPage > totalPages) currentPage = totalPages || 1;
  refreshList();
}


// runs on every page load

document.addEventListener('DOMContentLoaded', function () {

  // FORM PAGE
  const submitBtn = document.getElementById('submitBtn');
  if (submitBtn) {
    const params = new URLSearchParams(window.location.search);
    const editId = params.get('id');

    // pre-fill form if editing
    if (editId) {
      const record = getRecords().find(function(r) {
        return r.id === parseInt(editId);
      });
      if (record) {
        document.getElementById('nama').value      = record.nama;
        document.getElementById('alamat').value    = record.alamat;
        document.getElementById('gender').value    = record.gender;
        document.getElementById('tanggal').value   = record.tanggal;
        document.getElementById('jamMasuk').value  = record.jamMasuk;
        document.getElementById('jamKeluar').value = record.jamKeluar;
        submitBtn.innerHTML = '<i class="fa fa-dot-circle-o"></i> Update';
      }
    }

    submitBtn.addEventListener('click', function () {
      const data = {
        nama:      document.getElementById('nama').value.trim(),
        alamat:    document.getElementById('alamat').value.trim(),
        gender:    document.getElementById('gender').value,
        tanggal:   document.getElementById('tanggal').value,
        jamMasuk:  document.getElementById('jamMasuk').value,
        jamKeluar: document.getElementById('jamKeluar').value,
      };

      const error = validateForm(data);
      if (error) { alert(error); return; }

      editId ? updateRecord(parseInt(editId), data) : addRecord(data);
      window.location.href = 'daftar-kehadiran.html';
    });
  }

  // LIST PAGE
  const sortSelect = document.getElementById('sortBy');
  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      currentSort = this.value;
      currentPage = 1;
      refreshList();
    });
    refreshList();
  }

});
