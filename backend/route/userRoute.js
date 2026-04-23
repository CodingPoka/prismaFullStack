

import express from 'express';
import { createCustomer } from '../controller/userController.js';



const router=express.Router();

//router for create new customer
router.post("/register",createCustomer);


export default router;