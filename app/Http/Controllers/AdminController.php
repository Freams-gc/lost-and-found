<?php

namespace App\Http\Controllers;

use App\Models\LostItem;
use App\Models\FoundItem;
use App\Models\Claim;
use App\Models\User;
use App\Models\ItemNotification;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function __construct()
    {
        $this->middleware(function ($request, $next) {
            if (!auth()->user()->isAdmin() && !auth()->user()->isStaff()) {
                abort(403, 'Unauthorized access.');
            }
            return $next($request);
        });
    }

    public function dashboard()
    {
        $stats = [
            'total_lost_items' => LostItem::count(),
            'total_found_items' => FoundItem::count(),
            'pending_claims' => Claim::where('status', 'pending')->count(),
            'total_users' => User::count(),
            'recent_lost_items' => LostItem::with('user')->latest()->take(5)->get(),
            'recent_found_items' => FoundItem::with('user')->latest()->take(5)->get(),
            'pending_claims_list' => Claim::with(['claimant', 'lostItem', 'foundItem'])
                ->where('status', 'pending')
                ->latest()
                ->take(10)
                ->get(),
        ];

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
        ]);
    }

    public function claims()
    {
        $claims = Claim::with(['claimant', 'lostItem', 'foundItem', 'verifiedBy'])
            ->latest()
            ->paginate(20);

        return Inertia::render('Admin/Claims', [
            'claims' => $claims,
        ]);
    }

    public function allItems()
    {
        $lostItems = LostItem::with('user')->latest()->paginate(15, ['*'], 'lost_page');
        $foundItems = FoundItem::with('user')->latest()->paginate(15, ['*'], 'found_page');

        return Inertia::render('Admin/AllItems', [
            'lostItems' => $lostItems,
            'foundItems' => $foundItems,
        ]);
    }

    public function users()
    {
        $users = User::withCount(['lostItems', 'foundItems', 'claims'])
            ->latest()
            ->paginate(20);

        return Inertia::render('Admin/Users', [
            'users' => $users,
        ]);
    }
}