<?php

namespace Database\Seeders;

use App\Models\Property;
use Illuminate\Database\Seeder;

class PropertySeeder extends Seeder
{
    /**
     * Run the database seeds for Properties.
     */
    public function run(): void
    {
        $properties = [
            [
                'id' => 1,
                'name' => 'Friendlystay Homestay',
                'description' => 'Comfortable homestay located in Kolapakkam with modern facilities and cozy rooms.',
                'address' => '29, Thamizh Nagar 3rd St, Rajendran Nagar, Thiruvengadam Nagar, Kolapakkam, Gerugambakkam, Chennai, Tamil Nadu 600128',
                'price_min' => 1500,
                'price_max' => 3000,
                'amenities' => ['AC', 'Free WiFi', 'TV', 'Geyser', 'Kitchen', 'CCTV', 'Power Backup', 'Parking', 'Washing Machine'],
                'whatsapp_link' => 'https://wa.me/919840920824',
                'document_url' => '/documents/Brochure - Friendlystay Kolapakkam.pdf',
                'images' => [
                    'assets/kolapakkam/K_room1.JPG',
                    'assets/kolapakkam/K_room2.JPG',
                    'assets/kolapakkam/K_room3.JPG',
                    'assets/kolapakkam/K_room4.JPG',
                    'assets/kolapakkam/K_kitchen.JPG',
                ],
            ],
            [
                'id' => 2,
                'name' => 'Friendlystay Elite',
                'description' => 'Premium luxury stay in Mugilivakkam offering spacious rooms, dining hall, balcony, and outdoor kitchen.',
                'address' => 'Plot No 20, 10th Cross, 1st St, near Karpaga Vinayagar Temple, Madha Nagar Extension 1, Mugalivakkam, Chennai, Tamil Nadu 600125',
                'price_min' => 2000,
                'price_max' => 4000,
                'amenities' => ['AC', 'Free WiFi', 'TV', 'Geyser', 'Dining Hall', 'Balcony View', 'Outdoor Kitchen', 'CCTV', 'Power Backup', 'Parking', 'Washing Machine'],
                'whatsapp_link' => 'https://wa.me/919840920824',
                'document_url' => '/documents/Brochure - Friendlystay-Elite.pdf',
                'images' => [
                    'assets/Elite/E_hall1.JPG',
                    'assets/Elite/E_hall2.JPG',
                    'assets/Elite/E_dinning.JPG',
                    'assets/Elite/E_room1.JPG',
                    'assets/Elite/E_room2.JPG',
                    'assets/Elite/E_room3.JPG',
                    'assets/Elite/E_room4.JPG',
                    'assets/Elite/E_outkitch.JPG',
                    'assets/Elite/E_balcony.JPG',
                ],
            ],
            [
                'id' => 3,
                'name' => 'Friendlystay Prime',
                'description' => 'Modern homestay with executive rooms, elevator access, and elegant interior design.',
                'address' => '48, near Pon Vidyashram School, Sai Nagar, Porur, Chennai, Greater Chennai, Tamil Nadu 600116',
                'price_min' => 2000,
                'price_max' => 4000,
                'amenities' => ['AC', 'Free WiFi', 'TV', 'Geyser', 'Modular Kitchen', 'Lift / Elevator', 'CCTV', 'Power Backup', 'Parking', 'Washing Machine'],
                'whatsapp_link' => 'https://wa.me/919840920824',
                'document_url' => '/documents/Brochure - Friendlystay Prime.pdf',
                'images' => [
                    'assets/prime/P_ext.JPG',
                    'assets/prime/P_hall.JPG',
                    'assets/prime/P_kitchen.JPG',
                    'assets/prime/P_bedroom.JPG',
                    'assets/prime/P_bedroom1.JPG',
                    'assets/prime/P_lift.JPG',
                ],
            ],
        ];

        foreach ($properties as $data) {
            Property::updateOrCreate(['id' => $data['id']], $data);
        }
    }
}
