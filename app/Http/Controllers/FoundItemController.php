<?php

namespace App\Http\Controllers;

use App\Models\FoundItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class FoundItemController extends Controller
{
    public function index(Request $request)
    {
        $query = FoundItem::with('user')->latest();

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%")
                    ->orWhere('category', 'like', "%{$search}%")
                    ->orWhere('location_found', 'like', "%{$search}%");
            });
        }

        if ($request->has('category') && $request->category) {
            $query->where('category', $request->category);
        }

        if ($request->has('status') && $request->status) {
            $query->where('status', $request->status);
        }

        $foundItems = $query->paginate(12);

        return Inertia::render('FoundItems/Index', [
            'foundItems' => $foundItems,
            'filters' => $request->only(['search', 'category', 'status']),
        ]);
    }

    public function create()
    {
        return Inertia::render('FoundItems/Create');
    }

    public function report()
    {
        return Inertia::render('FoundItems/Report');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'category' => 'required|string|max:255',
            'location_found' => 'required|string|max:255',
            'date_found' => 'required|date',
            'photo' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('photo')) {
            $validated['photo'] = $request->file('photo')->store('found_items', 'public');
        }

        $validated['user_id'] = Auth::id();
        $validated['status'] = 'available';

        FoundItem::create($validated);

        return redirect()->route('found-items.index')
            ->with('success', 'Found item reported successfully.');
    }

    public function show(FoundItem $foundItem)
    {
        $foundItem->load(['user', 'claims.claimant']);
        $user = auth()->user();

        return Inertia::render('FoundItems/Show', [
            'foundItem' => $foundItem,
            'auth' => [
                'user' => $user,
                'can' => [
                    'update' => $user ? $user->can('update', $foundItem) : false,
                    'delete' => $user ? $user->can('delete', $foundItem) : false,
                ],
            ],
        ]);
    }

    public function edit(FoundItem $foundItem)
    {
        $this->authorize('update', $foundItem);

        return Inertia::render('FoundItems/Edit', [
            'foundItem' => $foundItem,
        ]);
    }

    public function update(Request $request, FoundItem $foundItem)
    {
        $this->authorize('update', $foundItem);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'category' => 'required|string|max:255',
            'location_found' => 'required|string|max:255',
            'date_found' => 'required|date',
            'photo' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('photo')) {
            if ($foundItem->photo) {
                Storage::disk('public')->delete($foundItem->photo);
            }
            $validated['photo'] = $request->file('photo')->store('found_items', 'public');
        }

        $foundItem->update($validated);

        return redirect()->route('found-items.show', $foundItem)
            ->with('success', 'Found item updated successfully.');
    }

    public function destroy(FoundItem $foundItem)
    {
        $this->authorize('delete', $foundItem);

        if ($foundItem->photo) {
            Storage::disk('public')->delete($foundItem->photo);
        }

        $foundItem->delete();

        return redirect()->route('found-items.index')
            ->with('success', 'Found item deleted successfully.');
    }
}