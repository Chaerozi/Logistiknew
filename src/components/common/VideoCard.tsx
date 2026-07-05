import { motion } from 'framer-motion';
import { Play, Clock } from 'lucide-react';
import { Video } from '../../types';

interface VideoCardProps {
  video: Video;
  index: number;
  onClick: () => void;
}

const VideoCard = ({ video, index, onClick }: VideoCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-soft hover:shadow-large transition-all duration-300"
    >
      {/* Thumbnail container */}
      <div className="relative aspect-video overflow-hidden">
        <motion.img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-large group-hover:bg-white transition-colors duration-300"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
              <Play className="w-6 h-6 text-white ml-1" fill="white" />
            </div>
          </motion.div>
        </div>

        {/* Duration badge */}
        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-black/50 backdrop-blur-sm text-white text-xs font-medium rounded-lg">
            <Clock className="w-3 h-3" />
            {video.duration}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 bg-white">
        <h4 className="font-semibold text-brand-heading text-base mb-1.5 group-hover:text-primary transition-colors duration-300">
          {video.title}
        </h4>
        <p className="text-brand-body text-sm line-clamp-2">{video.description}</p>
      </div>
    </motion.div>
  );
};

export default VideoCard;
