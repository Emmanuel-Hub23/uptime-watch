import Site from '../models/Site.js';
import Check from '../models/Check.js';
import { checkSite } from '../services/checker.js';

export async function createSite(req, res, next) {
  try {
    const site = await Site.create({ url: req.body.url });
    res.status(201).json({ success: true, data: site });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ success: false, message: 'This URL is already being watched' });
    }
    next(err);
  }
}

export async function listSites(req, res, next) {
  try {
    const sites = await Site.find().sort({ createdAt: -1 });
    res.json({ success: true, data: sites });
  } catch (err) {
    next(err);
  }
}

export async function deleteSite(req, res, next) {
  try {
    const site = await Site.findByIdAndDelete(req.params.id);
    if (!site) {
      return res.status(404).json({ success: false, message: 'Site not found' });
    }
    await Check.deleteMany({ site: site._id });
    res.json({ success: true, message: 'Site deleted' });
  } catch (err) {
    next(err);
  }
}
export async function getChecks(req, res, next) {
  try {
    const site = await Site.findById(req.params.id);
    if (!site) {
      return res.status(404).json({ success: false, message: 'Site not found' });
    }
    const limit = Number(req.query.limit) || 20;
    const checks = await Check.find({ site: site._id }).sort({ checkedAt: -1 }).limit(limit);
    res.json({ success: true, data: checks });
  } catch (err) {
    next(err);
  }
}

export async function getUptime(req, res, next) {
  try {
    const site = await Site.findById(req.params.id);
    if (!site) {
      return res.status(404).json({ success: false, message: 'Site not found' });
    }
    const total = await Check.countDocuments({ site: site._id });
    const up = await Check.countDocuments({ site: site._id, ok: true });
    const uptimePercent = total === 0 ? null : Math.round((up / total) * 10000) / 100;
    res.json({ success: true, data: { total, up, uptimePercent } });
  } catch (err) {
    next(err);
  }
}
export async function checkNow(req, res, next) {
  try {
    const site = await Site.findById(req.params.id);
    if (!site) {
      return res.status(404).json({ success: false, message: 'Site not found' });
    }
    const check = await checkSite(site);
    res.status(201).json({ success: true, data: check });
  } catch (err) {
    next(err);
  }
}