<?php

namespace App\Policies;

use App\Models\LostItem;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class LostItemPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return true; // Anyone authenticated can view lost items
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, LostItem $lostItem): bool
    {
        return true; // Anyone authenticated can view lost items
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return true; // Any authenticated user can report lost items
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, LostItem $lostItem): bool
    {
        return $user->id === $lostItem->user_id || $user->isAdmin() || $user->isStaff();
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, LostItem $lostItem): bool
    {
        return $user->id === $lostItem->user_id || $user->isAdmin() || $user->isStaff();
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, LostItem $lostItem): bool
    {
        return false;
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, LostItem $lostItem): bool
    {
        return false;
    }
}
