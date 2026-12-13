# Image jouet du canari : construite (sans publication) par la CI de ce depot
# pour verifier le contrat de docker-build-check.yml.
FROM alpine:3.22

ARG CODE_COMMIT=inconnu
ENV CODE_COMMIT=${CODE_COMMIT}

RUN echo "canari construit au commit ${CODE_COMMIT}" > /canari.txt

CMD ["cat", "/canari.txt"]
