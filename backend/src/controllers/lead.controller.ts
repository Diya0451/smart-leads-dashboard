import { Response } from "express";

import { LeadModel } from "../models/lead.model";

import { AuthRequest } from "../middleware/auth.middleware";

export const createLead = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const lead = await LeadModel.create({
      ...req.body,
      createdBy: req.user?.id,
    });

    res.status(201).json({
      success: true,
      lead,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Lead creation failed",
    });
  }
};

export const getLeads = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const {
  page = 1,
  limit = 10,
  status,
  source,
  search,
  sort = "latest",
} = req.query;

    const query: any = {};

    if (status) {
      query.status = status;
    }

    if (source) {
      query.source = source;
    }

    if (search) {
      query.$or = [
        {
          name: {
            $regex: search,
            $options: "i",
          },
        },
        {
          email: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    const total =
      await LeadModel.countDocuments(query);

    const leads = await LeadModel.find(query)
  .sort(
    sort === "latest"
      ? { createdAt: -1 }
      : { createdAt: 1 }
  )
  .skip((Number(page) - 1) * Number(limit))
  .limit(Number(limit));

    res.status(200).json({
      success: true,
      leads,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch leads",
    });
  }
};

export const updateLead = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const lead =
      await LeadModel.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.status(200).json({
      success: true,
      lead,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Update failed",
    });
  }
};

export const deleteLead = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    await LeadModel.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message: "Lead deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Delete failed",
    });
  }
};