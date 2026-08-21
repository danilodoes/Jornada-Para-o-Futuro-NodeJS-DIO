import { IncomingMessage, ServerResponse } from "http";
import { serviceListEpisodes } from "../services/list-episodes-service";
import { serviceFilterPodcasts } from "../services/filter-podcasts-service";
import { ContentType } from "../utils/content-type";
import { PodcastTransferModel } from "../models/Podcast-Transfer-Model";

const DEFAULT_CONTENT = { "Content-Type": ContentType.JSON };

export const getListEpisodes = async (res: ServerResponse) => {
  const content: PodcastTransferModel = await serviceListEpisodes();

  res.writeHead(content.statusCode, DEFAULT_CONTENT);
  res.write(JSON.stringify(content.body));
  res.end();
};

export const getFilterPodcasts = async (
  req: IncomingMessage,
  res: ServerResponse,
) => {
  const content: PodcastTransferModel = await serviceFilterPodcasts(req.url);

  res.writeHead(content.statusCode, DEFAULT_CONTENT);
  res.write(JSON.stringify(content.body));
  res.end();
};
