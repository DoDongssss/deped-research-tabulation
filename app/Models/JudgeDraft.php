<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JudgeDraft extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'presentation_id',
        'scores',
        'comments',
        'last_saved_at',
    ];

    protected $casts = [
        'scores' => 'array',
        'last_saved_at' => 'datetime',
    ];

    /**
     * Get the judge who created this draft
     */
    public function judge()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /**
     * Get the presentation this draft is for
     */
    public function presentation()
    {
        return $this->belongsTo(Presentation::class);
    }

    /**
     * Check if the draft is recent (within last 24 hours)
     */
    public function isRecent()
    {
        return $this->last_saved_at->isAfter(now()->subDay());
    }

    /**
     * Get the age of the draft in human readable format
     */
    public function getAgeAttribute()
    {
        return $this->last_saved_at->diffForHumans();
    }
} 