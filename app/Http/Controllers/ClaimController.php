<?php

namespace App\Http\Controllers;

use App\Models\Claim;
use App\Models\LostItem;
use App\Models\FoundItem;
use App\Models\ItemNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ClaimController extends Controller
{
    public function index(Request $request)
    {
        $query = Claim::with(['claimant', 'lostItem', 'foundItem', 'verifiedBy']);

        if (Auth::user()->isAdmin() || Auth::user()->isStaff()) {
            // Admin/Staff can see all claims
        } else {
            // Regular users can only see their own claims
            $query->where('claimant_id', Auth::id());
        }

        if ($request->has('status') && $request->status) {
            $query->where('status', $request->status);
        }

        $claims = $query->latest()->paginate(15);

        return Inertia::render('Claims/Index', [
            'claims' => $claims,
            'filters' => $request->only(['status']),
        ]);
    }

    public function create(Request $request)
    {
        $item = null;
        if ($request->has('lost_item_id')) {
            $item = LostItem::find($request->lost_item_id);
        } elseif ($request->has('found_item_id')) {
            $item = FoundItem::find($request->found_item_id);
        }

        return Inertia::render('Claims/Create', [
            'lost_item_id' => $request->lost_item_id,
            'found_item_id' => $request->found_item_id,
            'item' => $item ? [
                'title' => $item->title,
                'category' => $item->category,
            ] : null,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'lost_item_id' => 'nullable|exists:lost_items,id',
            'found_item_id' => 'nullable|exists:found_items,id',
            'claim_description' => 'required|string',
        ]);

        // Ensure exactly one of lost_item_id or found_item_id is provided
        if (!$validated['lost_item_id'] && !$validated['found_item_id']) {
            return back()->withErrors(['error' => 'Either lost item or found item must be specified.']);
        }

        if ($validated['lost_item_id'] && $validated['found_item_id']) {
            return back()->withErrors(['error' => 'A claim cannot be for both a lost item and a found item.']);
        }

        $validated['claimant_id'] = Auth::id();
        $validated['status'] = 'pending';

        $claim = Claim::create($validated);

        // Create notification for item owner
        if ($validated['lost_item_id']) {
            $item = LostItem::find($validated['lost_item_id']);
            ItemNotification::create([
                'user_id' => $item->user_id,
                'type' => 'claim',
                'title' => 'New Claim on Your Lost Item',
                'message' => Auth::user()->name . ' has submitted a claim for your lost item: ' . $item->title,
                'lost_item_id' => $item->id,
                'claim_id' => $claim->id,
            ]);
        } else {
            $item = FoundItem::find($validated['found_item_id']);
            ItemNotification::create([
                'user_id' => $item->user_id,
                'type' => 'claim',
                'title' => 'New Claim on Your Found Item',
                'message' => Auth::user()->name . ' has submitted a claim for your found item: ' . $item->title,
                'found_item_id' => $item->id,
                'claim_id' => $claim->id,
            ]);
        }

        return redirect()->route('claims.index')
            ->with('success', 'Claim submitted successfully. It will be reviewed by an administrator.');
    }

    public function show(Claim $claim)
    {
        $this->authorize('view', $claim);

        $claim->load(['claimant', 'lostItem.user', 'foundItem.user', 'verifiedBy']);

        return Inertia::render('Claims/Show', [
            'claim' => $claim,
        ]);
    }

    public function update(Request $request, Claim $claim)
    {
        $this->authorize('update', $claim);

        $validated = $request->validate([
            'status' => 'required|in:pending,approved,rejected',
            'admin_notes' => 'nullable|string',
        ]);

        if (in_array($validated['status'], ['approved', 'rejected'])) {
            $validated['verified_by'] = Auth::id();
            $validated['verified_at'] = now();
        }

        $claim->update($validated);

        // Update item status if claim is approved
        if ($validated['status'] === 'approved') {
            if ($claim->lost_item_id) {
                $claim->lostItem->update(['status' => 'claimed']);
            } else {
                $claim->foundItem->update(['status' => 'claimed']);
            }
        }

        // Create notification for claimant
        ItemNotification::create([
            'user_id' => $claim->claimant_id,
            'type' => 'claim_updated',
            'title' => 'Claim ' . ucfirst($validated['status']),
            'message' => 'Your claim has been ' . $validated['status'] . '.',
            'claim_id' => $claim->id,
            'lost_item_id' => $claim->lost_item_id,
            'found_item_id' => $claim->found_item_id,
        ]);

        return redirect()->route('claims.show', $claim)
            ->with('success', 'Claim updated successfully.');
    }
}