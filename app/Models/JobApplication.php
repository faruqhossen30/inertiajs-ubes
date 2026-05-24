<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JobApplication extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'email',
        'phone',
        'position',
        'experience',
        'country',
        'cv_path',
        'message',
        'status',
    ];

    protected $casts = [
        'status' => 'string',
    ];
}
