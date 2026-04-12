<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

// Public routes
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login',    [AuthController::class, 'login']);
    Route::post('/logout',   [AuthController::class, 'logout'])->middleware('auth:sanctum');
});

Route::get('/products',      [ProductController::class, 'index']);
Route::get('/products/{id}', [ProductController::class, 'show']);
Route::get('/categories',    [CategoryController::class, 'index']);

// Customer routes (authenticated)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/orders',      [OrderController::class, 'index']);
    Route::post('/orders',     [OrderController::class, 'store']);
    Route::get('/orders/{id}', [OrderController::class, 'show']);
});

// Admin routes
Route::middleware(['auth:sanctum', 'role:admin'])->prefix('admin')->group(function () {
    Route::post('/categories',           [CategoryController::class, 'store']);
    Route::post('/products',             [ProductController::class, 'store']);
    Route::put('/products/{id}',         [ProductController::class, 'update']);
    Route::delete('/products/{id}',      [ProductController::class, 'destroy']);
    Route::get('/orders',                [OrderController::class, 'adminIndex']);
    Route::put('/orders/{id}/status',    [OrderController::class, 'updateStatus']);
});
