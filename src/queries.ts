import { gql } from "@apollo/client";

export const GET_USER = gql`
  query GetUser($login: String!) {
    user: repositoryOwner(login: $login) {
      __typename
      ... on User {
        id
        login
        name
        avatarUrl
        bio
        url
        location
        company
        twitterUsername
        websiteUrl
        repositories(
          first: 100
          orderBy: { field: STARGAZERS, direction: DESC }
        ) {
          totalCount
          nodes {
            id
            name
            description
            stargazerCount
            forkCount
            url
            languages(first: 5) {
              edges {
                size
                node {
                  name
                }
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
      ... on Organization {
        id
        login
        name
        avatarUrl
        description
        url
        location
        websiteUrl
        repositories(
          first: 100
          orderBy: { field: STARGAZERS, direction: DESC }
        ) {
          totalCount
          nodes {
            id
            name
            description
            stargazerCount
            forkCount
            url
            languages(first: 5) {
              edges {
                size
                node {
                  name
                }
              }
            }
          }
        }
      }
    }
  }
`;
