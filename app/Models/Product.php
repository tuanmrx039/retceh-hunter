<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = [
        'name',
        'name_en',
        'category',
        'cat_label',
        'cat_label_en',
        'price',
        'old_price',
        'badge',
        'badge_en',
        'color',
        'stack',
        'description',
        'description_en',
        'features',
        'features_en',
        'version',
        'demo',
        'demo_en',
        'buy_url',
        'sort_order',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'price' => 'integer',
            'old_price' => 'integer',
            'stack' => 'array',
            'features' => 'array',
            'features_en' => 'array',
            'sort_order' => 'integer',
            'is_active' => 'boolean',
        ];
    }

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'nameEn' => $this->name_en,
            'cat' => $this->category,
            'catLabel' => $this->cat_label,
            'catLabelEn' => $this->cat_label_en,
            'price' => $this->price,
            'old' => $this->old_price,
            'badge' => $this->badge ?? '',
            'badgeEn' => $this->badge_en ?? '',
            'color' => $this->color,
            'stack' => $this->stack ?? [],
            'desc' => $this->description,
            'descEn' => $this->description_en,
            'features' => $this->features ?? [],
            'featuresEn' => $this->features_en ?? [],
            'version' => $this->version,
            'demo' => $this->demo,
            'demoEn' => $this->demo_en,
            'buyUrl' => $this->buy_url,
        ];
    }
}
