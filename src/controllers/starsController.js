const API_NINJAS_STARS_URL = "https://api.api-ninjas.com/v1/stars";

async function fetchStarsFromApi(queryString) {
    return fetch(`${API_NINJAS_STARS_URL}?${queryString}`, {
        method: "GET",
        headers: {
            "X-Api-Key": process.env.API_KEY,
            "Content-Type": "application/json",
        },
    });
}

export async function getStars(req, res) {
    try {
        const responsFromApi = await fetchStarsFromApi("max_distance_light_year=10000");

        if (!responsFromApi.ok) {
            return res.status(400).json({ error: "Error fetching data from API" });
        }

        const data = await responsFromApi.json();

        if (data.length === 0) {
            return res.status(400).json({ message: "No stars found", data });
        }

        return res.json({
            message: "Stars fetched successfully",
            data,
        });
    } catch (error) {
        console.error("Error fetching stars:", error);
        return res.status(400).json({ error: "Internal Server Error" });
    }
}

export async function getTopStars(req, res) {
    try {
        const responsFromApi = await fetchStarsFromApi("max_distance_light_year=5000");

        if (!responsFromApi.ok) {
            return res.status(400).json({ error: "Error fetching data from API" });
        }

        const data = await responsFromApi.json();

        if (data.length === 0) {
            return res.status(400).json({ message: "No stars found", data });
        }

        return res.json({
            message: "Stars fetched successfully",
            data,
        });
    } catch (error) {
        console.error("Error fetching top stars:", error);
        return res.status(400).json({ error: "Internal Server Error" });
    }
}

export async function getStarsByConstellation(req, res) {
    const { constellation } = req.query;

    if (!constellation) {
        return res.status(400).json({ error: "Constellation parameter is required." });
    }

    try {
        const apiResponse = await fetchStarsFromApi(
            `constellation=${encodeURIComponent(constellation)}`
        );

        if (!apiResponse.ok) {
            return res.status(apiResponse.status).json({
                error: "Failed to fetch stars.",
            });
        }

        const data = await apiResponse.json();

        if (data.length === 0) {
            return res.status(404).json({
                message: "No stars found for this constellation.",
                data: [],
            });
        }

        return res.json({
            message: "Stars by constellation fetched successfully",
            data,
        });
    } catch (error) {
        console.error("Error fetching stars:", error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}