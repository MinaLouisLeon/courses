# 01: a first image

```bash
docker build -t hello-docker .                 # build an image from the Dockerfile in this folder
docker image ls hello-docker                   # it's there, with its size
docker run --rm -p 3001:3000 hello-docker      # run a container; open http://localhost:3001
docker run --rm -p 3002:3000 -e GREETING="Ahlan" hello-docker   # same image, different settings
docker run -d --name hello -p 3001:3000 hello-docker            # in the background
docker ps                                      # running containers
docker logs hello                              # its output
docker exec -it hello sh                       # a shell inside it (exit to leave)
docker stop hello && docker rm hello           # stop and remove it
docker history hello-docker                    # the layers the image is made of
```
