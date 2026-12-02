/*  import { Router } from 'express';
import{logoutUser, registerUser} from '../controllers/user.controller.js';
import {upload} from "../middlewares/multer.middleware.js"
import { verify } from 'jsonwebtoken';
import { verifyJWT } from '../middlewares/auth.middleware.js';

const router = Router()

router.route("/register").post(
    upload.fields([
        {
            name:"avatar",
            maxCount:1
        },
        {
            name:"coverImage",
            maxCount:1
        }
    ]),
    
    registerUser
)

router.route("/login").post(loginUser)

//secured routes 

router.route("logout").post(verifyJWT, logoutUser)



export default router;
*/


import { Router } from 'express';

import {
    logoutUser,
    registerUser,
    loginUser,
    refreshAccessToken
} from '../controllers/user.controller.js';

import { upload } from '../middlewares/multer.middleware.js';
import { verifyJWT } from '../middlewares/auth.middleware.js';

const router = Router();

router.route("/register").post(
    upload.fields([
        {
            name: "avatar",
            maxCount: 1
        },
        {
            name: "coverImage",
            maxCount: 1
        }
    ]),
    registerUser
);

router.route("/login").post(loginUser);

// Secured routes
router.route("/logout").post(verifyJWT, logoutUser);
routes.route("/refresh-token").post(refreshAccessToken);

export default router;
