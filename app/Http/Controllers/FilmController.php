<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class FilmController extends Controller
{
    private $apiUrl = 'http://localhost:3000/api/films';

    // Tampilkan halaman utama
    public function index()
    {
        $response = Http::get($this->apiUrl);
        $films = $response->successful() ? $response->json()['data'] : [];
        
        return view('index', compact('films'));
    }

    // Tampilkan form create
    public function create()
    {
        return view('create');
    }

    // Store film baru
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|min:3',
            'deskripsi' => 'required|min:10',
            'tanggal_rilis' => 'required|date',
            'rating' => 'required|numeric|min:0|max:10'
        ]);

        $response = Http::post($this->apiUrl, $validated);

        if ($response->successful()) {
            return redirect()->route('films.index')
                           ->with('success', 'Film berhasil ditambahkan!');
        }

        return back()->with('error', 'Gagal menambahkan film');
    }

    // Tampilkan form edit
    public function edit($id)
    {
        $response = Http::get($this->apiUrl . '/' . $id);
        
        if ($response->successful()) {
            $film = $response->json()['data'];
            return view('edit', compact('film'));
        }

        return redirect()->route('films.index')
                       ->with('error', 'Film tidak ditemukan');
    }

    // Update film
    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'nama' => 'required|min:3',
            'deskripsi' => 'required|min:10',
            'tanggal_rilis' => 'required|date',
            'rating' => 'required|numeric|min:0|max:10'
        ]);

        $response = Http::put($this->apiUrl . '/' . $id, $validated);

        if ($response->successful()) {
            return redirect()->route('films.index')
                           ->with('success', 'Film berhasil diupdate!');
        }

        return back()->with('error', 'Gagal mengupdate film');
    }

    // Delete film
    public function destroy($id)
    {
        $response = Http::delete($this->apiUrl . '/' . $id);

        if ($response->successful()) {
            return redirect()->route('films.index')
                           ->with('success', 'Film berhasil dihapus!');
        }

        return back()->with('error', 'Gagal menghapus film');
    }
}