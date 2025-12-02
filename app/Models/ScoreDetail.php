<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ScoreDetail extends Model
{
    use HasFactory;

    protected $fillable = [
        'judge_score_id',
        'criterion_id',
        'rating',
        'points_earned',
    ];

    protected $casts = [
        'rating' => 'string',
        'points_earned' => 'integer',
    ];

    /**
     * Get the judge score that owns this detail.
     */
    public function judgeScore()
    {
        return $this->belongsTo(JudgeScore::class);
    }

    /**
     * Get the criterion that was scored.
     */
    public function criterion()
    {
        return $this->belongsTo(Criterion::class);
    }
} 