<?php

namespace App\Http\Controllers;

use App\Models\Message;
use App\Models\ItemNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class MessageController extends Controller
{
    public function index(Request $request)
    {
        $query = Message::with(['sender', 'receiver', 'lostItem', 'foundItem'])
            ->where(function ($q) {
                $q->where('sender_id', Auth::id())
                    ->orWhere('receiver_id', Auth::id());
            });

        if ($request->has('conversation_with')) {
            $userId = $request->conversation_with;
            $query->where(function ($q) use ($userId) {
                $q->where(function ($subQ) use ($userId) {
                    $subQ->where('sender_id', Auth::id())
                        ->where('receiver_id', $userId);
                })->orWhere(function ($subQ) use ($userId) {
                    $subQ->where('sender_id', $userId)
                        ->where('receiver_id', Auth::id());
                });
            });
        }

        $messages = $query->latest()->paginate(20);

        return Inertia::render('Messages/Index', [
            'messages' => $messages,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'receiver_id' => 'required|exists:users,id',
            'lost_item_id' => 'nullable|exists:lost_items,id',
            'found_item_id' => 'nullable|exists:found_items,id',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        $validated['sender_id'] = Auth::id();

        $message = Message::create($validated);

        // Create notification for receiver
        ItemNotification::create([
            'user_id' => $validated['receiver_id'],
            'type' => 'message',
            'title' => 'New Message from ' . Auth::user()->name,
            'message' => $validated['subject'],
            'lost_item_id' => $validated['lost_item_id'] ?? null,
            'found_item_id' => $validated['found_item_id'] ?? null,
        ]);

        return redirect()->back()
            ->with('success', 'Message sent successfully.');
    }

    public function show(Message $message)
    {
        $this->authorize('view', $message);

        // Mark as read if receiver is viewing
        if ($message->receiver_id === Auth::id() && !$message->read_at) {
            $message->update(['read_at' => now()]);
            $message->refresh();
        }

        $message->load(['sender', 'receiver', 'lostItem', 'foundItem']);

        return Inertia::render('Messages/Show', [
            'message' => $message,
            'auth' => [
                'user' => Auth::user(),
            ],
        ]);
    }

    public function markAsRead(Message $message)
    {
        $this->authorize('update', $message);

        $message->update(['read_at' => now()]);

        return response()->json(['success' => true]);
    }
}