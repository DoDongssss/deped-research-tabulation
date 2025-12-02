<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Criterion extends Model
{
    use HasFactory;

    protected $fillable = [
        'category_id',
        'name',
        'description',
        'max_points',
        'excellent_points',
        'good_points',
        'fair_points',
        'order',
        'is_active',
    ];

    protected $casts = [
        'max_points' => 'integer',
        'excellent_points' => 'integer',
        'good_points' => 'integer',
        'fair_points' => 'integer',
        'order' => 'integer',
        'is_active' => 'boolean',
    ];

    /**
     * Get the category that owns the criterion.
     */
    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * Get the score details for this criterion.
     */
    public function scoreDetails()
    {
        return $this->hasMany(ScoreDetail::class);
    }
} 