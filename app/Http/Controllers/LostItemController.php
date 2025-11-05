<?php

namespace App\Http\Controllers;

use App\Models\LostItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class LostItemController extends Controller
{
    public function index(Request $request)
    {
        $query = LostItem::with('user')->latest();

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%")
                    ->orWhere('category', 'like', "%{$search}%")
                    ->orWhere('location_lost', 'like', "%{$search}%");
            });
        }

        if ($request->has('category') && $request->category) {
            $query->where('category', $request->category);
        }

        if ($request->has('status') && $request->status) {
            $query->where('status', $request->status);
        }

        $lostItems = $query->paginate(12);

        return Inertia::render('LostItems/Index', [
            'lostItems' => $lostItems,
            'filters' => $request->only(['search', 'category', 'status']),
        ]);
    }

    public function create()
    {
        return Inertia::render('LostItems/Create');
    }

    public function report()
    {
        return Inertia::render('LostItems/Report');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'category' => 'required|string|max:255',
            'location_lost' => 'required|string|max:255',
            'date_lost' => 'required|date',
            'photo' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('photo')) {
            $validated['photo'] = $request->file('photo')->store('lost_items', 'public');
        }

        $validated['user_id'] = Auth::id();
        $validated['status'] = 'lost';

        LostItem::create($validated);

        return redirect()->route('lost-items.index')
            ->with('success', 'Lost item reported successfully.');
    }

    public function show(LostItem $lostItem)
    {
        $lostItem->load(['user', 'claims.claimant']);
        $user = auth()->user();

        return Inertia::render('LostItems/Show', [
            'lostItem' => $lostItem,
            'auth' => [
                'user' => $user,
                'can' => [
                    'update' => $user ? $user->can('update', $lostItem) : false,
                    'delete' => $user ? $user->can('delete', $lostItem) : false,
                ],
            ],
        ]);
    }

    public function edit(LostItem $lostItem)
    {
        $this->authorize('update', $lostItem);

        return Inertia::render('LostItems/Edit', [
            'lostItem' => $lostItem,
        ]);
    }

    public function update(Request $request, LostItem $lostItem)
    {
        $this->authorize('update', $lostItem);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'category' => 'required|string|max:255',
            'location_lost' => 'required|string|max:255',
            'date_lost' => 'required|date',
            'photo' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('photo')) {
            if ($lostItem->photo) {
                Storage::disk('public')->delete($lostItem->photo);
            }
            $validated['photo'] = $request->file('photo')->store('lost_items', 'public');
        }

        $lostItem->update($validated);

        return redirect()->route('lost-items.show', $lostItem)
            ->with('success', 'Lost item updated successfully.');
    }

    public function destroy(LostItem $lostItem)
    {
        $this->authorize('delete', $lostItem);

        if ($lostItem->photo) {
            Storage::disk('public')->delete($lostItem->photo);
        }

        $lostItem->delete();

        return redirect()->route('lost-items.index')
            ->with('success', 'Lost item deleted successfully.');
    }
}