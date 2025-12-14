<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Daftar Film</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
    <div class="container mt-5">
        <div class="row">
            <div class="col-md-10 mx-auto">
                
                <h2 class="text-center mb-4">Daftar Film</h2>

                <!-- Alert Messages -->
                @if(session('success'))
                    <div class="alert alert-success alert-dismissible fade show">
                        {{ session('success') }}
                        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                    </div>
                @endif

                @if(session('error'))
                    <div class="alert alert-danger alert-dismissible fade show">
                        {{ session('error') }}
                        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                    </div>
                @endif

                <!-- Button Tambah -->
                <div class="mb-3">
                    <a href="{{ route('films.create') }}" class="btn btn-primary">
                        + Tambah Film Baru
                    </a>
                </div>

                <!-- Tabel Film -->
                <div class="card">
                    <div class="card-body">
                        <table class="table table-striped table-hover">
                            <thead class="table-dark">
                                <tr>
                                    <th>ID</th>
                                    <th>Nama Film</th>
                                    <th>Deskripsi</th>
                                    <th>Tanggal Rilis</th>
                                    <th>Rating</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                @forelse($films as $film)
                                    <tr>
                                        <td>{{ $film['id'] }}</td>
                                        <td>{{ $film['nama'] }}</td>
                                        <td>{{ Str::limit($film['deskripsi'], 50) }}</td>
                                        <td>{{ date('d M Y', strtotime($film['tanggal_rilis'])) }}</td>
                                        <td>
                                            <span class="badge bg-warning text-dark">
                                                {{ $film['rating'] }}/10
                                            </span>
                                        </td>
                                        <td>
                                            <a href="{{ route('films.edit', $film['id']) }}" 
                                               class="btn btn-sm btn-warning">Edit</a>
                                            
                                            <form action="{{ route('films.destroy', $film['id']) }}" 
                                                  method="POST" 
                                                  class="d-inline"
                                                  onsubmit="return confirm('Yakin ingin menghapus?')">
                                                @csrf
                                                @method('DELETE')
                                                <button type="submit" class="btn btn-sm btn-danger">Hapus</button>
                                            </form>
                                        </td>
                                    </tr>
                                @empty
                                    <tr>
                                        <td colspan="6" class="text-center">
                                            Belum ada data film
                                        </td>
                                    </tr>
                                @endforelse
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>