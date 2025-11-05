<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\ClaimController;
use App\Http\Controllers\FoundItemController;
use App\Http\Controllers\LostItemController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\NotificationController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

// Public Lost & Found browsing routes for guests and authenticated users
Route::resource('lost-items', LostItemController::class)->only(['index', 'show']);
Route::resource('found-items', FoundItemController::class)->only(['index', 'show']);

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        $user = auth()->user();
        $stats = [
            'lost_items_count' => $user->lostItems()->count(),
            'found_items_count' => $user->foundItems()->count(),
            'claims_count' => $user->claims()->count(),
            'unread_notifications' => $user->notifications()->whereNull('read_at')->count(),
        ];
        return Inertia::render('dashboard', ['stats' => $stats]);
    })->name('dashboard');

    // Report landing page
    Route::get('report', function () {
        return Inertia::render('Report/Index');
    })->name('report.index');

    // Lost Items Routes (protected create/update/delete)
    Route::resource('lost-items', LostItemController::class)->except(['index', 'show']);
    Route::get('lost-items/report', [LostItemController::class, 'report'])->name('lost-items.report');

    // Found Items Routes (protected create/update/delete)
    Route::resource('found-items', FoundItemController::class)->except(['index', 'show']);
    Route::get('found-items/report', [FoundItemController::class, 'report'])->name('found-items.report');

    // Claims Routes
    Route::resource('claims', ClaimController::class)->except(['edit', 'destroy']);

    // Messages Routes
    Route::get('messages', [MessageController::class, 'index'])->name('messages.index');
    Route::post('messages', [MessageController::class, 'store'])->name('messages.store');
    Route::get('messages/{message}', [MessageController::class, 'show'])->name('messages.show');
    Route::post('messages/{message}/mark-read', [MessageController::class, 'markAsRead'])->name('messages.mark-read');

    // Notifications Routes
    Route::get('notifications', [NotificationController::class, 'index'])->name('notifications.index');
    Route::get('notifications/unread-count', [NotificationController::class, 'unreadCount'])->name('notifications.unread-count');
    Route::post('notifications/{notification}/mark-read', [NotificationController::class, 'markAsRead'])->name('notifications.mark-read');
    Route::post('notifications/mark-all-read', [NotificationController::class, 'markAllAsRead'])->name('notifications.mark-all-read');

    // Admin Routes (protected by controller middleware)
    Route::prefix('admin')->name('admin.')->group(function () {
        Route::get('dashboard', [AdminController::class, 'dashboard'])->name('dashboard');
        Route::get('claims', [AdminController::class, 'claims'])->name('claims');
        Route::get('items', [AdminController::class, 'allItems'])->name('items');
        Route::get('users', [AdminController::class, 'users'])->name('users');
    });
});

require __DIR__.'/settings.php';
