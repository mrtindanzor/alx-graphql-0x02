import { GET_EPISODES_TYPES } from "@/interfaces";
import { gql, TypedDocumentNode } from "@apollo/client";

export const GET_EPISODES: TypedDocumentNode<GET_EPISODES_TYPES> = gql`
  query getEpisodes($page: Int, $filter: FilterEpisode) {
    episodes(page: $page, filter: $filter) {
      info {
        pages
        next
        prev
        count
      }
      results {
        id
        name
        air_date
        episode
      }
    }
  }
`;