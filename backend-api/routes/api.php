<?php

use App\Http\Controllers\AgencyController;
use App\Http\Controllers\AgentController;
use App\Http\Controllers\PropertyController;
use App\Http\Controllers\ListingController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\SubscriptionController;
use App\Http\Controllers\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('register', [AuthController::class, 'register']);
Route::post('login', [AuthController::class, 'login']);
Route::middleware('auth:sanctum')->get('user', function (Request $request) {
    return $request->user();
});
Route::middleware('auth:sanctum')->post('logout', [AuthController::class, 'logout']);

Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('agencies', AgencyController::class);
    Route::apiResource('agents', AgentController::class);
    Route::apiResource('properties', PropertyController::class);
    Route::apiResource('listings', ListingController::class);
    Route::apiResource('transactions', TransactionController::class);
    Route::apiResource('messages', MessageController::class);
    Route::apiResource('subscriptions', SubscriptionController::class);
});
