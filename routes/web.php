<?php

use App\Http\Controllers\FrontendController;
use Illuminate\Support\Facades\Route;

// Public Frontend Routes
Route::get('/', [FrontendController::class, 'home'])->name('home');
Route::get('/about-us', [FrontendController::class, 'about'])->name('about');
Route::get('/our-services', [FrontendController::class, 'services'])->name('services');
Route::get('/apply', [FrontendController::class, 'applyForm'])->name('apply');
Route::post('/apply', [FrontendController::class, 'applySubmit'])->name('apply.submit');
Route::get('/contact', [FrontendController::class, 'contactForm'])->name('contact');
Route::post('/contact', [FrontendController::class, 'contactSubmit'])->name('contact.submit');

require __DIR__.'/auth.php';
