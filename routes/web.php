<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome/Index', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard/Index');
})->name('dashboard');

// React学習チャプター - 新構造対応
Route::get('/chapters', function () {
    return Inertia::render('Chapters/Index');
})->name('chapters.index');

// メインセクション（basics, hooks, advanced, laravel）
Route::get('/chapters/{chapter}', function ($chapter) {
    $validSections = ['basics', 'hooks', 'advanced', 'laravel'];

    if (!in_array($chapter, $validSections)) {
        abort(404);
    }

    return Inertia::render('Chapters/Show', [
        'chapter' => $chapter
    ]);
})->name('chapters.show');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
