<?php

namespace App\Policies;

use App\Models\ItemNotification;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class ItemNotificationPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return true; // Users can view their notifications
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, ItemNotification $itemNotification): bool
    {
        return $user->id === $itemNotification->user_id;
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return false; // Only system can create notifications
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, ItemNotification $itemNotification): bool
    {
        return $user->id === $itemNotification->user_id; // Users can mark their own notifications as read
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, ItemNotification $itemNotification): bool
    {
        return false;
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, ItemNotification $itemNotification): bool
    {
        return false;
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, ItemNotification $itemNotification): bool
    {
        return false;
    }
}
