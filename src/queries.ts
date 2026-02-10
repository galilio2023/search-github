import { gql } from "@apollo/client";

export const GET_USER = gql`
  query ($login: String!) {
    user(login: $login) {
      name
      login
      avatarUrl
      bio
      url
      location
      company
      twitterUsername
      websiteUrl
      repositories(first: 100) {
        totalCount
        nodes {
          name
          description
          stargazerCount
          forkCount
          url
          languages(first: 5) {
            edges {
              node {
                name
              }
              size
            }
          }
        }
      }
      followers {
        totalCount
      }
      following {
        totalCount
      }
      gists {
        totalCount
      }
    }
  }
`;
