import { Request, Response } from "express";

import Lead from "../models/lead";


// CREATE LEAD

export const createLead = async (
  req: Request,
  res: Response
): Promise<void> => {

  try {

    const lead = await Lead.create(
      req.body
    );

    res.status(201).json({
      success: true,
      lead,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// GET LEADS

export const getLeads = async (
  req: Request,
  res: Response
): Promise<void> => {

  try {

    const {
      status,
      source,
      search,
      page = 1,
    } = req.query;

    const limit = 10;

    const skip =
      (Number(page) - 1) * limit;

    let query: any = {};

    // FILTER STATUS

    if (status) {
      query.status = status;
    }

    // FILTER SOURCE

    if (source) {
      query.source = source;
    }

    // SEARCH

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
      await Lead.countDocuments(query);

    const leads =
      await Lead.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

    res.status(200).json({
      success: true,
      total,
      currentPage: Number(page),
      totalPages: Math.ceil(
        total / limit
      ),
      data: leads,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// GET SINGLE LEAD

export const getLeadById = async (
  req: Request,
  res: Response
): Promise<void> => {

  try {

    const lead =
      await Lead.findById(
        req.params.id
      );

    if (!lead) {

      res.status(404).json({
        success: false,
        message: "Lead not found",
      });

      return;
    }

    res.status(200).json({
      success: true,
      lead,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// UPDATE LEAD

export const updateLead = async (
  req: Request,
  res: Response
): Promise<void> => {

  try {

    const lead =
      await Lead.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    if (!lead) {

      res.status(404).json({
        success: false,
        message: "Lead not found",
      });

      return;
    }

    res.status(200).json({
      success: true,
      lead,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// DELETE LEAD

export const deleteLead = async (
  req: Request,
  res: Response
): Promise<void> => {

  try {

    const lead =
      await Lead.findByIdAndDelete(
        req.params.id
      );

    if (!lead) {

      res.status(404).json({
        success: false,
        message: "Lead not found",
      });

      return;
    }

    res.status(200).json({
      success: true,
      message: "Lead deleted",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};