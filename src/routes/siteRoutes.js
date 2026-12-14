import { Router } from 'express';
import { body, param, query } from 'express-validator';
import { validate } from '../middleware/validate.js';
import {createSite, listSites,deleteSite,checkNow, getChecks, getUptime,
} from '../controllers/siteController.js';


const router = Router();

router.post(
  '/',
  body('url')
    .trim()
    .isURL({ protocols: ['http', 'https'], require_protocol: true })
    .withMessage('Enter a full URL starting with http:// or https://'),
  validate,
  createSite
);

router.get('/', listSites);


router.delete('/:id', param('id').isMongoId().withMessage('Invalid site id'), validate, deleteSite);

router.post('/:id/check', param('id').isMongoId().withMessage('Invalid site id'), validate, checkNow);
router.get(
  '/:id/checks',
  param('id').isMongoId().withMessage('Invalid site id'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('limit must be between 1 and 100'),
  validate,
  getChecks
);

router.get('/:id/uptime', param('id').isMongoId().withMessage('Invalid site id'), validate, getUptime);

export default router;
