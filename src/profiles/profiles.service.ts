import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { CreateProfileDto } from './dto/create-profile.dto';
import type { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfilesService {
    private profiles = [
        {
            id: randomUUID(),
            name: "<Brianna Watts>",
            description: "Software Engineer",
        },
        {
            id: randomUUID(),
            name: "<Jasper Quinn>",
            description: "Network Engineer",
        },
        {
            id: randomUUID(),
            name: "<Jenny Lee>",
            description: "Data Analyst",
        },
        {
            id: randomUUID(),
            name: "<Joshua Harris>",
            description: "Business Analyst",
        },
    ];

    //GET /profiles
    //Service to fetch all profiles
    fetchAllProfiles() {
        return this.profiles;
    }

    //GET /profiles/:id
    //Service to fetch a profile by id and return a profile object
    fetchProfileById(id: string) {
        const matchingProfile = this.profiles.find((profile) => profile.id === id);

        if(!matchingProfile) {
            throw new NotFoundException(`Profile with id ${id} not found`);
        }
        return matchingProfile;
    }

    //POST /profiles
    //Service to create a profile
    createProfile(createProfileDto: CreateProfileDto) {
        const userProfile = {
            id: randomUUID(),
            ...createProfileDto,
        }
        this.profiles.unshift(userProfile);
        return userProfile;
    }

    //PUT /profiles/:id
    //Service to update a profile by id
    updateProfile(id: string, updateProfileDto: UpdateProfileDto) {
        // const profileIndex = this.profiles.findIndex((profile) => profile.id === id);
        // this.profiles[profileIndex] = { ...this.profiles[profileIndex], ...updateProfileDto};
        // return this.profiles[profileIndex]

        const matchingProfile = this.profiles.find((profile) => profile.id === id);
        if(!matchingProfile) {
                throw new NotFoundException('Profile not found');
        }
        matchingProfile.name = updateProfileDto.name;
        matchingProfile.description = updateProfileDto.description;
        return matchingProfile;
    }

    //DELETE /profiles/:id
    //Service to delete a profile by id
    deleteProfile(id: string): void {
        const matchingProfileIndex = this.profiles.findIndex((profile) => profile.id === id);

        if(matchingProfileIndex === -1)
            throw new NotFoundException(
            `Profile with id ${id} not found`
        )

        this.profiles.splice(matchingProfileIndex, 1);
    }

}
