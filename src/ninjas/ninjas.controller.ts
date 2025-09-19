import { Body, Controller, Delete, Get, NotFoundException, Param, Post, Put, Query } from '@nestjs/common';
import { CreateNinjaDto } from './dto/create-ninja.dto';
import { NinjasService } from './ninjas.service';


@Controller('ninjas')
export class NinjasController {

    /**
     * Constructor
     */
    constructor(
        private readonly ninjasService: NinjasService
    ) {}


    /**
     * Create Ninja
     * 
     * @description Create a new Ninja.
     * @param createNinjaDto 
     * @returns 
     */
    @Post()
    createNinja(@Body() createNinjaDto: CreateNinjaDto) {
        return this.ninjasService.createNinja(createNinjaDto);
    }


    /**
     * Get Ninjas
     * 
     * @description Get all Ninjas.
     * @param name 
     * @returns 
     */
    @Get()
    getNinjas() {
        return this.ninjasService.getNinjas();
    }


    /**
     * Get Ninja
     * 
     * @description Get a Ninja by id.
     * @param id 
     * @returns 
     */
    @Get(':id')
    getNinja(@Param('id') id: string) {
        try {
            return this.ninjasService.getNinja(id);
        } catch (error) {
            throw new NotFoundException('Ninja not found');
        }
    }

    
    /**
     * Update Ninja
     * 
     * @description Update a Ninja by id.
     * @param id 
     * @param updateNinjaDto 
     * @returns 
     */
    @Put(':id')
    updateNinja(@Param('id') id: string, @Body() updateNinjaDto: CreateNinjaDto) {
        return this.ninjasService.updateNinja(id, updateNinjaDto);
    }
    

    /**
     * Delete Ninja
     * 
     * @description Delete a Ninja by id.
     * @param id 
     * @returns 
     */
    @Delete(':id')
    deleteNinja(@Param('id') id: string) {
        return this.ninjasService.deleteNinja(id);
    }
}