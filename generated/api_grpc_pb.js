// GENERATED CODE -- DO NOT EDIT!

'use strict';
var grpc = require('@grpc/grpc-js');
var api_pb = require('./api_pb.js');

function serialize_users_CreateUserRequest(arg) {
  if (!(arg instanceof api_pb.CreateUserRequest)) {
    throw new Error('Expected argument of type users.CreateUserRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_users_CreateUserRequest(buffer_arg) {
  return api_pb.CreateUserRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_users_DeleteUserResponse(arg) {
  if (!(arg instanceof api_pb.DeleteUserResponse)) {
    throw new Error('Expected argument of type users.DeleteUserResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_users_DeleteUserResponse(buffer_arg) {
  return api_pb.DeleteUserResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_users_Empty(arg) {
  if (!(arg instanceof api_pb.Empty)) {
    throw new Error('Expected argument of type users.Empty');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_users_Empty(buffer_arg) {
  return api_pb.Empty.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_users_Summary(arg) {
  if (!(arg instanceof api_pb.Summary)) {
    throw new Error('Expected argument of type users.Summary');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_users_Summary(buffer_arg) {
  return api_pb.Summary.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_users_User(arg) {
  if (!(arg instanceof api_pb.User)) {
    throw new Error('Expected argument of type users.User');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_users_User(buffer_arg) {
  return api_pb.User.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_users_UserList(arg) {
  if (!(arg instanceof api_pb.UserList)) {
    throw new Error('Expected argument of type users.UserList');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_users_UserList(buffer_arg) {
  return api_pb.UserList.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_users_UserRequest(arg) {
  if (!(arg instanceof api_pb.UserRequest)) {
    throw new Error('Expected argument of type users.UserRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_users_UserRequest(buffer_arg) {
  return api_pb.UserRequest.deserializeBinary(new Uint8Array(buffer_arg));
}


var UserServiceService = exports.UserServiceService = {
  getUser: {
    path: '/users.UserService/GetUser',
    requestStream: false,
    responseStream: false,
    requestType: api_pb.UserRequest,
    responseType: api_pb.User,
    requestSerialize: serialize_users_UserRequest,
    requestDeserialize: deserialize_users_UserRequest,
    responseSerialize: serialize_users_User,
    responseDeserialize: deserialize_users_User,
  },
  createUser: {
    path: '/users.UserService/CreateUser',
    requestStream: false,
    responseStream: false,
    requestType: api_pb.CreateUserRequest,
    responseType: api_pb.User,
    requestSerialize: serialize_users_CreateUserRequest,
    requestDeserialize: deserialize_users_CreateUserRequest,
    responseSerialize: serialize_users_User,
    responseDeserialize: deserialize_users_User,
  },
  deleteUser: {
    path: '/users.UserService/DeleteUser',
    requestStream: false,
    responseStream: false,
    requestType: api_pb.UserRequest,
    responseType: api_pb.DeleteUserResponse,
    requestSerialize: serialize_users_UserRequest,
    requestDeserialize: deserialize_users_UserRequest,
    responseSerialize: serialize_users_DeleteUserResponse,
    responseDeserialize: deserialize_users_DeleteUserResponse,
  },
  listUsers: {
    path: '/users.UserService/ListUsers',
    requestStream: false,
    responseStream: false,
    requestType: api_pb.Empty,
    responseType: api_pb.UserList,
    requestSerialize: serialize_users_Empty,
    requestDeserialize: deserialize_users_Empty,
    responseSerialize: serialize_users_UserList,
    responseDeserialize: deserialize_users_UserList,
  },
  listUsersStream: {
    path: '/users.UserService/ListUsersStream',
    requestStream: false,
    responseStream: true,
    requestType: api_pb.Empty,
    responseType: api_pb.User,
    requestSerialize: serialize_users_Empty,
    requestDeserialize: deserialize_users_Empty,
    responseSerialize: serialize_users_User,
    responseDeserialize: deserialize_users_User,
  },
  countCreatedUsers: {
    path: '/users.UserService/CountCreatedUsers',
    requestStream: true,
    responseStream: false,
    requestType: api_pb.CreateUserRequest,
    responseType: api_pb.Summary,
    requestSerialize: serialize_users_CreateUserRequest,
    requestDeserialize: deserialize_users_CreateUserRequest,
    responseSerialize: serialize_users_Summary,
    responseDeserialize: deserialize_users_Summary,
  },
  userChat: {
    path: '/users.UserService/UserChat',
    requestStream: true,
    responseStream: true,
    requestType: api_pb.UserRequest,
    responseType: api_pb.User,
    requestSerialize: serialize_users_UserRequest,
    requestDeserialize: deserialize_users_UserRequest,
    responseSerialize: serialize_users_User,
    responseDeserialize: deserialize_users_User,
  },
};

exports.UserServiceClient = grpc.makeGenericClientConstructor(UserServiceService, 'UserService');
