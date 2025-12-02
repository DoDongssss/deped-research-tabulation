<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Theme extends Model
{
    use HasFactory;

    protected $fillable = [
        'category_id',
        'name',
        'description',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    /**
     * Get the category that owns the theme.
     */
    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * Get the presentations for this theme.
     */
    public function presentations()
    {
        return $this->hasMany(Presentation::class);
    }

    /**
     * Get the judges assigned to this theme.
     */
    public function assignedJudges()
    {
        return $this->belongsToMany(User::class, 'judge_theme_assignments')
            ->withTimestamps()
            ->wherePivot('is_active', true);
    }
} 