<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JudgeScore extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'presentation_id',
        'total_score',
        'comments',
        'status',
        'submitted_at',
    ];

    protected $casts = [
        'status' => 'string',
        'submitted_at' => 'datetime',
    ];

    /**
     * Get the judge who gave this score.
     */
    public function judge()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /**
     * Get the presentation that was scored.
     */
    public function presentation()
    {
        return $this->belongsTo(Presentation::class);
    }

    /**
     * Get the score details for this judge score.
     */
    public function scoreDetails()
    {
        return $this->hasMany(ScoreDetail::class);
    }
} 