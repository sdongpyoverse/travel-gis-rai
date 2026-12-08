<?php

namespace Tests\Unit;

use App\Models\Place;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Tests\TestCase;

class PlaceTest extends TestCase
{
    public function test_user_relationship_uses_user_id(): void
    {
        $relation = (new Place)->user();

        $this->assertInstanceOf(BelongsTo::class, $relation);
        $this->assertSame('user_id', $relation->getForeignKeyName());
    }

    public function test_category_relationship_uses_category_id(): void
    {
        $relation = (new Place)->category();

        $this->assertInstanceOf(BelongsTo::class, $relation);
        $this->assertSame('category_id', $relation->getForeignKeyName());
    }

    public function test_images_relationship_uses_place_id(): void
    {
        $relation = (new Place)->images();

        $this->assertInstanceOf(HasMany::class, $relation);
        $this->assertSame('place_id', $relation->getForeignKeyName());
    }
}
