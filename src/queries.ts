import { gql } from "@apollo/client";

export const GET_USER = gql`
  query ($login: String!) {
    user: repositoryOwner(login: $login) {
      ... on User {
        name
        login
        avatarUrl
        bio
        url
        location
        company
        twitterUsername
        websiteUrl
        repositories(first: 100, orderBy: {field: STARGAZERS, direction: DESC}) {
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
      ... on Organization {
        name
        login
        avatarUrl
        bio: description
        url
        location
        company: name
        twitterUsername
        websiteUrl
        repositories(first: 100, orderBy: {field: STARGAZERS, direction: DESC}) {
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
      }
    }
  }
`;
