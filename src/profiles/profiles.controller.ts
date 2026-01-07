import {
    Controller, Get, Query, Param, Post, Put, Delete, Body, HttpCode,
    HttpStatus, ParseUUIDPipe, UseGuards
} from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto'
import { UpdateProfileDto } from './dto/update-profile.dto'
import { ProfilesService } from './profiles.service'
import { ProfilesGuard } from './profiles.guard'
import type { UUID } from 'crypto'

@Controller('profiles')
export class ProfilesController {
    constructor(private profilesService: ProfilesService) {}

    // //GET /profiles
    @Get()
    fetchAllProfiles() {
        return this.profilesService.fetchAllProfiles();
    }
    //Get /profiles by location
    @Get()
    fetchProfilesByLocation(@Query('location') location: string){
        return [ { location }];
    }

    //GET /profiles/:id
    @Get(':id')
    fetchProfileById(@Param('id', ParseUUIDPipe) id: UUID){
       return this.profilesService.fetchProfileById(id);
    }

    //POST /profiles
    @Post()
    createProfile(@Body() createProfileDto: CreateProfileDto) {
        return {
            message: "Profile created successfully",
            profile: this.profilesService.createProfile(createProfileDto)
        }
    }

    //PUT /profiles/:id
    @Put(':id')
    updateProfile(@Param('id', ParseUUIDPipe) id: UUID, @Body() updateProfileDto: UpdateProfileDto ) {
        return {
            profile: this.profilesService.updateProfile(id, updateProfileDto)
        }
    }

    //DELETE /profiles/:id
    @Delete(':id')
    @UseGuards(ProfilesGuard)
    @HttpCode(HttpStatus.NO_CONTENT)
    deleteProfile(@Param('id', ParseUUIDPipe) id: UUID) {
        this.profilesService.deleteProfile(id);
    }
}
