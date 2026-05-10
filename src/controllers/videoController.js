import videos from "../data/videos.js"

export const getVideos = (req, res) => {

  res.status(200).json({
    success: true,
    videos
  })
}

export const likeVideo = (req, res) => {

  const { videoId } = req.body

  const video = videos.find(
    (v) => v.id === videoId
  )

  if (!video) {
    return res.status(404).json({
      success: false,
      message: "Video not found"
    })
  }

  video.likes += 1

  res.status(200).json({
    success: true,
    likes: video.likes
  })
}

export const shareVideo = (req, res) => {

  const { videoId, platform } = req.body

  console.log(
    `Video ${videoId} shared on ${platform}`
  )

  res.status(200).json({
    success: true,
    message: "Share tracked"
  })
}