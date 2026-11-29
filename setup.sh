git pull origin master;
docker stop go-outing-back;
docker rm go-outing-back;
docker build -t go-outing-back .;
docker run -p 443:6666 --network=go_outing_network -d --name go-outing-back go-outing-back:latest
docker image prune -f; # f不用确认
docker start go-outing-back
