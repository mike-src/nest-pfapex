import { Injectable } from '@nestjs/common';
import { CreateNinjaDto } from './dto/create-ninja.dto';
import { randomUUID } from 'node:crypto';
import { UpdateNinjaDto } from './dto/update-ninja.dto';

@Injectable()
export class NinjasService {
    private ninjas = [
        {
            id: '6535de53-7e15-4e4f-85a2-21ef34e38219',
            name: 'Naruto',
            age: 25,
            belt: 'black',
            weight: 150,
            height: 6
        },
        {
            id: '6535de53-7e15-4e4f-85a2-21ef34e38220',
            name: 'Sasuke',
            age: 25,
            belt: 'green',
            weight: 150,
            height: 6
        },
        {
            id: '6535de53-7e15-4e4f-85a2-21ef34e38221',
            name: 'Sakura',
            age: 25,
            belt: 'white',
            weight: 150,
            height: 6
        }
    ];


    /**
     * Get Ninjas
     * 
     * @description Get all Ninjas.
     * @param belt 
     * @returns Array<Ninja>
     */
    getNinjas() {
        return this.ninjas;
    };


    /**
     * Get Ninja
     * 
     * @description Get a Ninja by id.
     * @param id 
     * @returns Array<Ninja>
     */
    getNinja(id: string) {

        // filter ninja by id
        const ninja =  this.ninjas.find((ninja) => ninja.id === id);

        // if not found, throw exception
        if(!ninja) {
            throw new Error('Ninja not found');
        }

        // return ninja
        return ninja;
    };


    /**
     * Create Ninja
     * 
     * @description Create a new Ninja.
     * @param ninja 
     * @returns 
     */
    createNinja(ninja: CreateNinjaDto) {

        // create new ninja assigning the uuid
        const newNinja = {
            ...ninja,
            id: randomUUID(),
        }

        // update ninjas
        this.ninjas = [...this.ninjas, newNinja];

        return this.ninjas;
    }


    /**
     * Update Ninja
     * 
     * @description Update a Ninja by specified id.
     * @param id 
     * @param ninja 
     * @returns 
     */
    updateNinja(id: string, updateNinjaDto: UpdateNinjaDto) {

        // find and update ninja
        const update = this.ninjas.map((ninja) => {
            if(ninja.id === id) {
                return {
                    ...ninja,
                    ...updateNinjaDto
                }
            }

            // return updated ninja
            return ninja;
        });

        // return updated ninja
        return update;
    };


    /**
     * Delete Ninja
     * 
     * @description Delete a Ninja by specified id.
     * @param id 
     * @returns 
     */
    deleteNinja(id: string) {

        // filter ninja by id
        const deleteNinja = this.ninjas.filter((ninja) => ninja.id !== id);

        // if not found, throw exception
        if(!deleteNinja) {
            throw new Error('Ninja not found');
        }

        return deleteNinja;
    }
}
